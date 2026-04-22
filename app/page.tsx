"use client"

import { useEffect, useState } from "react"
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,ResponsiveContainer
} from "recharts"

const COLORS = ["#16a34a", "#ca8a04", "#dc2626"]

export default function Home() {
  const [items, setItems] = useState<any[]>([])
  const [category, setCategory] = useState("")
  const [status, setStatus] = useState("")
  const [search, setSearch] = useState("")
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [newReorder, setNewReorder] = useState<number | string>("")
  const [newNotes, setNewNotes] = useState("")
  const [loading, setLoading] = useState(true)

  // 🔁 Fetch function (reuse)
  const fetchData = () => {
    setLoading(true)
    const query = new URLSearchParams()

    if (category) query.append("category", category)
    if (status) query.append("status", status)
    if (search) query.append("search", search)

    fetch(`/api/inventory?${query.toString()}`)
      .then(res => res.json())
      .then(data => {
        setItems(data)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchData()
  }, [category, status, search])

  function getStatus(item: any) {
    if (item.quantity_on_hand === 0) return "out_of_stock"
    if (item.quantity_on_hand <= item.reorder_point) return "low_stock"
    return "in_stock"
  }

  // 📊 Pie data
  const chartData = [
    { name: "In Stock", value: items.filter(i => getStatus(i) === "in_stock").length },
    { name: "Low Stock", value: items.filter(i => getStatus(i) === "low_stock").length },
    { name: "Out of Stock", value: items.filter(i => getStatus(i) === "out_of_stock").length }
  ]

  // 📊 Bar data
  const barData = items.map(item => ({
    name: item.name.substring(0, 8),
    quantity: item.quantity_on_hand,
    reorder: item.reorder_point
  }))

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Inventory Dashboard</h1>

      {/* ✅ KPI CARDS */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded border bg-green-50">
          <h2 className="text-xl font-bold text-green-600">{chartData[0].value}</h2>
          <p>In Stock</p>
        </div>

        <div className="p-4 rounded border bg-yellow-50">
          <h2 className="text-xl font-bold text-yellow-600">{chartData[1].value}</h2>
          <p>Low Stock</p>
        </div>

        <div className="p-4 rounded border bg-red-50">
          <h2 className="text-xl font-bold text-red-600">{chartData[2].value}</h2>
          <p>Out of Stock</p>
        </div>
      </div>

      {/* ✅ CHARTS */}
      {items.length>0 &&(
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        {/* Bar Chart */}
        <div className="border p-4 rounded shadow-sm bg-white">
          <h2 className="font-semibold mb-2">Quantity vs Reorder</h2>

          <ResponsiveContainer width="100%" height={300}>
         <BarChart data={barData}>
         <CartesianGrid strokeDasharray="3 3" />
         <XAxis dataKey="name" />
         <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="quantity" fill="#16a34a" />
        <Bar dataKey="reorder" fill="#ca8a04" />
        </BarChart>
       </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="border p-4 rounded flex justify-center">
          <ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie data={chartData} dataKey="value" outerRadius={100} label>
      {chartData.map((_, index) => (
        <Cell key={index} fill={COLORS[index]} />
      ))}
    </Pie>
    <Tooltip />
    <Legend />
  </PieChart>
</ResponsiveContainer>
        </div>

      </div>
      
    )}


      {/* FILTERS */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="border p-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select className="border p-2" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Packaging">Packaging</option>
          <option value="Equipment">Equipment</option>
          <option value="Labels">Labels</option>
          <option value="Safety">Safety</option>
          <option value="Storage">Storage</option>
        </select>

        <select className="border p-2" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="in_stock">In Stock</option>
          <option value="low_stock">Low Stock</option>
          <option value="out_of_stock">Out of Stock</option>
        </select>
      </div>

      {/* TABLE */}
      {/* TABLE */}
      {loading ?(
        <p className="text-center py-10">Loading...</p>
      ):
items.length === 0 ? (
  <div className="text-center py-10 text-gray-500">
    No items found
  </div>
) : (
  <table className="w-full border">
    <thead className="bg-gray-100">
      <tr>
        <th className="border p-2">Name</th>
        <th className="border p-2">SKU</th>
        <th className="border p-2">Category</th>
        <th className="border p-2">Qty</th>
        <th className="border p-2">Reorder</th>
        <th className="border p-2">Status</th>
        <th className="border p-2">Action</th>
      </tr>
    </thead>

    <tbody>
      {items.map(item => (
        <tr key={item.id} className="text-center">
          <td className="border p-2 text-left">
            <div>{item.name}</div>
            {item.notes && (
              <div className="text-xs text-gray-400">{item.notes}</div>
            )}
          </td>

          <td className="border p-2">{item.sku}</td>
          <td className="border p-2">{item.category}</td>
          <td className="border p-2">{item.quantity_on_hand}</td>
          <td className="border p-2">{item.reorder_point}</td>

          <td className="border p-2">
            {getStatus(item) === "out_of_stock" && <span className="px-2 py-1 text-xs rounded bg-red-100 text-red-600">Out of stock</span>}
            {getStatus(item) === "low_stock" && <span className="text-yellow-600">Low stock</span>}
            {getStatus(item) === "in_stock" && <span className="text-green-600">In stock</span>}
          </td>

          <td className="border p-2">
            <button
              className="bg-blue-500 text-white px-2 py-1 rounded"
              onClick={() => {
                setSelectedItem(item)
                setNewReorder(item.reorder_point)
                setNewNotes(item.notes || "")
              }}
            >
              Edit
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)}

      {/* MODAL */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white p-6 rounded w-[400px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 font-semibold">
              Edit: {selectedItem.name}
            </h2>

            <input
              type="number"
              className="border p-2 w-full mb-3"
              value={newReorder}
              onChange={(e) => setNewReorder(e.target.value)}
            />

            <input
              className="border p-2 w-full mb-3"
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={() => {
                  fetch(`/api/inventory/${selectedItem.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      reorder_point: Number(newReorder),
                      notes: newNotes
                    })
                  }).then(() => {
                    setSelectedItem(null)
                    fetchData()
                  })
                }}
              >
                Save
              </button>

              <button onClick={() => setSelectedItem(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}