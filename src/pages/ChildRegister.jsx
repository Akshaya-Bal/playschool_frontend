import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { registerChild } from "../services/userapi";

export default function ChildRegister() {
    const [message, setMessage] = useState("");

    // ✅ Mutation setup
    const mutation = useMutation({
        mutationFn: registerChild,

    });

    // ✅ Validation schema
    const validationSchema = Yup.object({
        name: Yup.string().required("Name is required"),
        guardian_name: Yup.string().required("Guardian name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Password is required"),
        age: Yup.number()
            .max(6, "Too old")
            .required("Age is required"),
        gender: Yup.string()
            .oneOf(["male", "female"], "Invalid gender")
            .required("Gender is required"),
        address: Yup.string().required("Address is required"),
        mob_no: Yup.string()
            .matches(/^[0-9]{10}$/, "Must be 10 digits")
            .required("Mobile number is required"),
    });

    // ✅ Formik setup
    const formik = useFormik({
        initialValues: {
            name: "",
            guardian_name: "",
            email: "",
            password: "",
            age: "",
            gender: "",
            address: "",
            mob_no: "",
        },
        validationSchema,
        onSubmit: async (values) => {
            try {

                const data = await mutation.mutateAsync(values); // use service
                alert('hgjshjgdjh')

            } catch (error) {
                console.log(error);

            }
        },
    });

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient -to-br from-blue-100 via-purple-100 to-pink-100">
            <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-center text-purple-700 mb-6">
                    Child Registration
                </h2>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    {/* Child Name */}
                    <div>
                        <label className="block text-gray-700">Child Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        />
                        {formik.touched.name && formik.errors.name && (
                            <div className={errorText}>{formik.errors.name}</div>
                        )}
                    </div>


                    {/* Email */}
                    <div>
                        <label className="block text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <div className={errorText}>{formik.errors.email}</div>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        />
                        {formik.touched.password && formik.errors.password && (
                            <div className={errorText}>{formik.errors.password}</div>
                        )}
                    </div>

                    {/* Age */}
                    <div>
                        <label className="block text-gray-700">Age</label>
                        <input
                            type="number"
                            name="age"
                            value={formik.values.age}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        />
                        {formik.touched.age && formik.errors.age && (
                            <div className={errorText}>{formik.errors.age}</div>
                        )}
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block text-gray-700">Gender</label>
                        <select
                            name="gender"
                            value={formik.values.gender}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        >
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                        {formik.touched.gender && formik.errors.gender && (
                            <div className={errorText}>{formik.errors.gender}</div>
                        )}
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-gray-700">Address</label>
                        <textarea
                            name="address"
                            value={formik.values.address}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        />
                        {formik.touched.address && formik.errors.address && (
                            <div className={errorText}>{formik.errors.address}</div>
                        )}
                    </div>

                    {/* Guardian Name */}
                    <div>
                        <label className="block text-gray-700">Guardian Name</label>
                        <input
                            type="text"
                            name="guardian_name"
                            value={formik.values.guardian_name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        />
                        {formik.touched.guardian_name && formik.errors.guardian_name && (
                            <div className={errorText}>{formik.errors.guardian_name}</div>
                        )}
                    </div>


                    {/* Mobile Number */}
                    <div>
                        <label className="block text-gray-700">Mobile Number</label>
                        <input
                            type="text"
                            name="mob_no"
                            value={formik.values.mob_no}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={inputField}
                        />
                        {formik.touched.mob_no && formik.errors.mob_no && (
                            <div className={errorText}>{formik.errors.mob_no}</div>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
                        disabled={mutation.isLoading}
                    >
                        {mutation.isLoading ? "Registering..." : "Register Child"}
                    </button>
                </form>

                {/* Message */}
                {message && (
                    <p
                        className={`mt-4 text-center text-sm ${mutation.isError ? "text-red-600" : "text-green-600"
                            }`}
                    >
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}

// ✅ Reusable Tailwind classes
const inputField =
    "w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400";
const errorText = "text-red-500 text-sm";
