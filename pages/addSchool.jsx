import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const [loading, setLoading] = useState(false);
const onSubmit = async (data) => {
  setLoading(true);
  const formData = new FormData();

  formData.append("name", data.name);
  formData.append("address", data.address);
  formData.append("city", data.city);
  formData.append("state", data.state);
  formData.append("contact", data.contact);
  formData.append("email_id", data.email_id);
  if (data.image && data.image[0]) {
    formData.append("image", data.image[0]);
  }

  const res = await fetch("/api/addSchool", {
    method: "POST",
    body: formData,
  });
 

    const result = await res.json();
    alert(result.message || result.error);
    reset();
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Add School</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("name", { required: "School name is required" })}
            placeholder="School Name"
            className="w-full p-2 border rounded"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}

          <input
            {...register("address")}
            placeholder="Address"
            className="w-full p-2 border rounded"
          />

          <input
            {...register("city")}
            placeholder="City"
            className="w-full p-2 border rounded"
          />

          <input
            {...register("state")}
            placeholder="State"
            className="w-full p-2 border rounded"
          />

          <input
            type="number"
            {...register("contact", {
              required: "Contact number is required",
              minLength: { value: 10, message: "Must be 10 digits" },
              maxLength: { value: 10, message: "Must be 10 digits" },
            })}
            placeholder="Contact Number"
            className="w-full p-2 border rounded"
          />
          {errors.contact && (
            <p className="text-red-500">{errors.contact.message}</p>
          )}

          <input
            type="email"
            {...register("email_id", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
            })}
            placeholder="Email"
            className="w-full p-2 border rounded"
          />
          {errors.email_id && (
            <p className="text-red-500">{errors.email_id.message}</p>
          )}

          <input
            type="file"
            {...register("image", { required: "Image is required" })}
            accept="image/*"
            className="w-full"
          />
          {errors.image && (
            <p className="text-red-500">{errors.image.message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            {loading ? "Saving..." : "Add School"}
          </button>
        </form>
      </div>
    </div>
  );
}
