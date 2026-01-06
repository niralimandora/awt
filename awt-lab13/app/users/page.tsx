import { users } from '@/app/generated/prisma/browser'
import { prisma } from '@/app/lib/prisma'
import Link from 'next/link'
import React from 'react'
import DeleteButton from '../ui/DeleteButton'

async function UserList() {
  const data = await prisma.users.findMany()

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        User List
      </h2>

      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="w-full border-collapse bg-white">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-left">
              <th className="px-6 py-3">Username</th>
              <th className="px-6 py-3">Details</th>
              <th className="px-6 py-3">Edit</th>
              <th className="px-6 py-3">Delete</th>
            </tr>
          </thead>

          <tbody>
            {data.map((u: users) => (
              <tr
                key={u.UserID}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium text-gray-800">
                  {u.UserName}
                </td>

                <td className="px-6 py-4">
                  <Link
                    href={`/users/${u.UserID}`}
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </Link>
                </td>

                <td className="px-6 py-4">
                  <Link
                    href={`/users/edit/${u.UserID}`}
                    className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600 transition"
                  >
                    Edit
                  </Link>
                </td>

                <td className="px-6 py-4">
                  <DeleteButton id={u.UserID} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UserList
