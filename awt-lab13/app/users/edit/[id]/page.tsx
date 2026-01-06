import { prisma } from '@/app/lib/prisma'
import { EditUserAction } from '@/app/actions/EditUserAction'
import React from 'react'

async function EditUser({ params }: { params: Promise<{ id: number }> }) {
    const { id } = await params

    const data = await prisma.users.findFirst({
        where: { UserID: Number(id) },
        include: {
            tasks: true,
        },
    })

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    ✏️ Edit User
                </h2>

                <form action={EditUserAction} className="space-y-5">
                    {/* Hidden ID */}
                    <input
                        type="hidden"
                        name="id"
                        defaultValue={data?.UserID}
                    />

                    {/* Username */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Username
                        </label>
                        <input
                            type="text"
                            name="UserName"
                            defaultValue={data?.UserName ?? ""}
                            className="w-full px-4 py-2 border rounded-lg"
                            required
                        />

                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            name="Password"
                            defaultValue={data?.Password ?? ""}
                            placeholder="Enter password"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
                    >
                        💾 Update User
                    </button>
                </form>
            </div>
        </div>
    )
}

export default EditUser
