import { Mail, Phone, User } from "lucide-react";

export interface Customer {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

interface Props {
  customers: Customer[];
  loading: boolean;
}

const LatestCustomers = ({
  customers,
  loading,
}: Props) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold">
          Latest Customers
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Recently registered users
        </p>
      </div>

      <div className="divide-y">
        {loading ? (
          <div className="p-8 text-center text-slate-400">
            Loading...
          </div>
        ) : customers.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            No Customers
          </div>
        ) : (
          customers.map((customer) => (
            <div
              key={customer._id}
              className="flex items-center justify-between p-5 hover:bg-slate-50"
            >
              <div className="flex items-center gap-4">
                {customer.avatar ? (
                  <img
                    src={customer.avatar}
                    className="h-14 w-14 rounded-full object-cover"
                    alt=""
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                    <User size={24} />
                  </div>
                )}

                <div>
                  <h4 className="font-semibold">
                    {customer.firstName} {customer.lastName}
                  </h4>

                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                    <Mail size={14} />

                    {customer.email}
                  </div>

                  {customer.phone && (
                    <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                      <Phone size={14} />

                      {customer.phone}
                    </div>
                  )}
                </div>
              </div>

              <span className="text-xs text-slate-400">
                {new Date(customer.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LatestCustomers;