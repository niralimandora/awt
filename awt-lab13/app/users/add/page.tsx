import { AddUserAction } from '@/app/actions/AddUserAction'
import React from 'react'

function AddUser() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add New User
        </h2>

        <form action={AddUserAction} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              name="UserName"
              placeholder="Enter username"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              name="Password"
              placeholder="Enter password"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add User
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddUser
