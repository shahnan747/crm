import axios from "axios";
import { useEffect, useState } from "react";

function Userdata() {
    const [customers, setCustomers] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        customerName: "",
        customerEmail: "",
        customerPhone: "",
    });

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const fetchCustomers = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/customers",
                config
            );

            setCustomers(data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const addCustomer = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:5000/api/customers",
                form,
                config
            );

            setForm({
                customerName: "",
                customerEmail: "",
                customerPhone: "",
            });

            fetchCustomers();
        } catch (error) {
            console.log(error);
        }
    };

    const updateCustomer = async (e) => {
        e.preventDefault();

        try {
            await axios.put(
                `http://localhost:5000/api/customers/${editingId}`,
                form,
                config
            );

            setEditingId(null);

            setForm({
                customerName: "",
                customerEmail: "",
                customerPhone: "",
            });

            fetchCustomers();
        } catch (error) {
            console.log(error);
        }
    };

    const editCustomer = (customer) => {
        setEditingId(customer._id);

        setForm({
            customerName: customer.customerName,
            customerEmail: customer.customerEmail,
            customerPhone: customer.customerPhone,
        });
    };

    const deleteCustomer = async (id) => {
        await axios.delete(
            `http://localhost:5000/api/customers/${id}`,
            config
        );

        fetchCustomers();
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl mb-5">
                Customer Management
            </h1>

            <form
                onSubmit={
                    editingId
                        ? updateCustomer
                        : addCustomer
                }
                className="flex items-center gap-3 mb-6"
            >
                <input
                    className="border p-3 w-64 rounded"
                    placeholder="Customer Name"
                    value={form.customerName}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            customerName: e.target.value,
                        })
                    }
                />

                <input
                    className="border p-3 w-64 rounded"
                    placeholder="Email"
                    value={form.customerEmail}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            customerEmail: e.target.value,
                        })
                    }
                />

                <input
                    className="border p-3 w-64 rounded"
                    placeholder="Phone"
                    value={form.customerPhone}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            customerPhone: e.target.value,
                        })
                    }
                />

                <button className="bg-blue-500 text-white px-6 py-3 rounded">
                    {editingId ? "Update" : "Add"}
                </button>
            </form>

            <table className="w-full border border-collapse">
                <thead>
                    <tr>
                        <th className="border p-3 text-left">Name</th>
                        <th className="border p-3 text-left">Email</th>
                        <th className="border p-3 text-left">Phone</th>
                        <th className="border p-3 text-left">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer._id}
                        className="hover:bg-gray-50"
                        >
                            <td className="border p-3">{customer.customerName}</td>
                            <td className="border p-3">{customer.customerEmail}</td>
                            <td className="border p-3">{customer.customerPhone}</td>

                            <td className="border p-3 text-center">
                            <div className="flex justify-center gap-2">
                                <button
                                    onClick={() => editCustomer(customer)}
                                    className="bg-yellow-500 text-white px-3 py-2 rounded"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        deleteCustomer(customer._id)
                                    }
                                    className="bg-red-500 text-white px-3 py-2 rounded"
                                >
                                    Delete
                                </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Userdata;