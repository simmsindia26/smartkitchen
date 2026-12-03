import Shipment from "../models/Shipment.js";
import * as shipping from "../services/shipmozo.service.js";
const sendResult = (res, result) => {
  if (!result || String(result.result) !== "1") return res.status(400).json({ success: false, message: result?.message || "Shipmozo request failed", providerResponse: result });
  return res.json({ success: true, data: result.data, message: result.message });
};
const handleError = (res, error) => {
  const providerResponse = error.response?.data;
  console.error("Shipmozo error:", providerResponse || error.message);
  return res.status(error.response ? 502 : 500).json({ success: false, message: providerResponse?.message || error.message || "Shipping service request failed" });
};
export const getShippingInfo = async (req,res) => { try { return sendResult(res, await shipping.checkApi()); } catch(e) { return handleError(res,e); } };
export const checkPincode = async (req,res) => { try {
 const {pickupPincode,deliveryPincode}=req.body;
 if(!/^\d{6}$/.test(String(pickupPincode||""))||!/^\d{6}$/.test(String(deliveryPincode||""))) return res.status(400).json({success:false,message:"Valid six-digit pickup and delivery pincodes are required"});
 return sendResult(res,await shipping.checkServiceability(pickupPincode,deliveryPincode));
} catch(e){return handleError(res,e);} };
export const calculateShippingRates = async(req,res)=>{try{
 const {pickup_pincode,delivery_pincode,payment_type,shipment_type,order_amount,type_of_package,rov_type,cod_amount,weight,dimensions}=req.body;
 if(!/^\d{6}$/.test(String(pickup_pincode||""))||!/^\d{6}$/.test(String(delivery_pincode||""))||!["PREPAID","COD"].includes(payment_type)||!shipment_type||!Number.isFinite(Number(order_amount))||!Number.isFinite(Number(weight))||Number(weight)<=0||!Array.isArray(dimensions)||!dimensions.length) return res.status(400).json({success:false,message:"Invalid or incomplete shipment rate request"});
 return sendResult(res,await shipping.calculateRates({pickup_pincode:Number(pickup_pincode),delivery_pincode:Number(delivery_pincode),payment_type,shipment_type,order_amount:Number(order_amount),type_of_package,rov_type,cod_amount:payment_type==="COD"?String(cod_amount??""):"",weight:Number(weight),dimensions}));
}catch(e){return handleError(res,e);}};
// IMPORTANT: Before production, fetch the actual order from MongoDB and build this payload server-side.
export const createShipment = async(req,res)=>{try{
 const p=req.body,orderId=String(p.order_id||"").trim();
 if(!orderId)return res.status(400).json({success:false,message:"order_id is required"});
 const required=["order_date","consignee_name","consignee_phone","consignee_address_line_one","consignee_pin_code","consignee_city","consignee_state","product_detail","payment_type","weight","length","width","height","warehouse_id"];
 const missing=required.filter(k=>p[k]===undefined||p[k]===null||p[k]==="");
 if(missing.length||!Array.isArray(p.product_detail)||!p.product_detail.length||!["PREPAID","COD"].includes(p.payment_type))return res.status(400).json({success:false,message:"Invalid shipment payload",missing});
 let s=await Shipment.findOne({orderId});
 if(s&&s.status!=="FAILED")return res.status(409).json({success:false,message:"A shipment record already exists for this order",shipment:s});
 if(!s)s=new Shipment({orderId,warehouseId:String(p.warehouse_id)});
 try{const r=await shipping.pushOrder(p);if(String(r?.result)!=="1"){s.status="FAILED";s.lastError=r?.message||"Shipmozo rejected the order";await s.save();return sendResult(res,r);}
 s.status="PUSHED";s.shipmozoReferenceId=r.data?.reference_id||orderId;s.warehouseId=String(p.warehouse_id);s.lastError="";await s.save();return res.status(201).json({success:true,message:r.message||"Order pushed to Shipmozo",shipment:s,providerResponse:r.data});
 }catch(e){s.status="FAILED";s.lastError=e.response?.data?.message||e.message||"Request failed";await s.save();return handleError(res,e);}
}catch(e){return handleError(res,e);}};
export const assignShipmentCourier=async(req,res)=>{try{
 const {orderId}=req.params,{courierId,autoAssign}=req.body,s=await Shipment.findOne({orderId});
 if(!s)return res.status(404).json({success:false,message:"Shipment not found"});
 const r=autoAssign?await shipping.autoAssignOrder(orderId):courierId?await shipping.assignCourier(orderId,courierId):null;
 if(!r)return res.status(400).json({success:false,message:"Provide courierId or set autoAssign to true"});if(String(r.result)!=="1")return sendResult(res,r);
 s.status="COURIER_ASSIGNED";s.courierId=courierId?Number(courierId):undefined;s.courier=r.data?.courier_company||r.data?.courier||r.data?.courier_company_service||s.courier;s.awbNumber=r.data?.awb_number||s.awbNumber;await s.save();return res.json({success:true,message:r.message,shipment:s,providerResponse:r.data});
}catch(e){return handleError(res,e);}};
export const scheduleShipmentPickup=async(req,res)=>{try{const s=await Shipment.findOne({orderId:req.params.orderId});if(!s)return res.status(404).json({success:false,message:"Shipment not found"});const r=await shipping.schedulePickup(s.orderId);if(String(r?.result)!=="1")return sendResult(res,r);const d=r.data||{};s.awbNumber=d.awb_number||s.awbNumber;s.courier=d.courier||s.courier;s.status="PICKUP_PENDING";s.trackingData=d;s.lastSyncedAt=new Date();await s.save();return res.json({success:true,message:r.message,shipment:s});}catch(e){return handleError(res,e);}};
export const getShipmentTracking=async(req,res)=>{try{const s=await Shipment.findOne({orderId:req.params.orderId});if(!s)return res.status(404).json({success:false,message:"Shipment not found"});if(!s.awbNumber)return res.status(409).json({success:false,message:"Shipment does not have an AWB number yet"});const r=await shipping.trackOrder(s.awbNumber);if(String(r?.result)!=="1")return sendResult(res,r);const d=r.data||{};s.trackingStatus=d.current_status||s.trackingStatus;s.courier=d.courier||s.courier;s.expectedDeliveryDate=d.expected_delivery_date?new Date(d.expected_delivery_date):s.expectedDeliveryDate;s.trackingData=d;s.lastSyncedAt=new Date();const st=String(d.current_status||"").toLowerCase();if(st.includes("deliver"))s.status="DELIVERED";else if(st.includes("transit"))s.status="IN_TRANSIT";else if(st.includes("pickup"))s.status="PICKUP_PENDING";await s.save();return res.json({success:true,shipment:s,tracking:d});}catch(e){return handleError(res,e);}};
export const getShipmentLabel=async(req,res)=>{try{const s=await Shipment.findOne({orderId:req.params.orderId});if(!s?.awbNumber)return res.status(404).json({success:false,message:"Shipment or AWB number not found"});const r=await shipping.getOrderLabel(s.awbNumber);if(String(r?.result)!=="1")return sendResult(res,r);const label=r.data?.[0]?.label;if(!label)return res.status(404).json({success:false,message:"No shipping label returned by Shipmozo"});return res.json({success:true,label,createdAt:r.data[0].created_at});}catch(e){return handleError(res,e);}};
export const cancelShipment=async(req,res)=>{try{const s=await Shipment.findOne({orderId:req.params.orderId});if(!s?.awbNumber)return res.status(404).json({success:false,message:"Shipment or AWB number not found"});const r=await shipping.cancelOrder(s.orderId,s.awbNumber);if(String(r?.result)!=="1")return sendResult(res,r);s.status="CANCELLED";await s.save();return res.json({success:true,message:r.message,shipment:s});}catch(e){return handleError(res,e);}};
export const listShipments=async(req,res)=>{try{const page=Math.max(1,Number(req.query.page)||1),limit=Math.min(100,Math.max(1,Number(req.query.limit)||20)),filter={};if(req.query.status)filter.status=req.query.status;const [shipments,total]=await Promise.all([Shipment.find(filter).sort({createdAt:-1}).skip((page-1)*limit).limit(limit).lean(),Shipment.countDocuments(filter)]);return res.json({success:true,shipments,pagination:{page,limit,total,pages:Math.ceil(total/limit)}});}catch(e){return handleError(res,e);}};
export const listWarehouses=async(req,res)=>{try{return sendResult(res,await shipping.getWarehouses());}catch(e){return handleError(res,e);}};
export const listReturnReasons=async(req,res)=>{try{return sendResult(res,await shipping.getReturnReasons());}catch(e){return handleError(res,e);}};
export const createReturnShipment=async(req,res)=>{try{const p=req.body;if(!p.order_id||!p.return_reason_id||!p.customer_request||!Array.isArray(p.product_detail)||!p.product_detail.length)return res.status(400).json({success:false,message:"Missing required return-order fields"});return sendResult(res,await shipping.pushReturnOrder(p));}catch(e){return handleError(res,e);}};
