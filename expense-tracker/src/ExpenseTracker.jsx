// import React, { useState } from "react";
// import { Card, CardContent } from "./components/ui/card";
// import { Button } from "./components/ui/button";
// import { Input } from "./components/ui/input";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

// export default function ExpenseTracker() {
//   // State to track all expenses
//   const [expenses, setExpenses] = useState([]);

//   // State to track all incoming funds
//   const [funds, setFunds] = useState([]);

//   // Form state for adding a new expense
//   const [form, setForm] = useState({
//     date: "",
//     item: "",
//     quantity: "",
//     category: "",
//     price: "",
//   });

//   // Form state for adding a new fund entry
//   const [fundForm, setFundForm] = useState({
//     date: "",
//     source: "",
//     amount: "",
//   });

//   // Predefined categories for expenses
//   const categories = ["Food", "Clothes", "Recharges", "Bills", "Travel", "Other"];

//   // Colors for pie chart slices
//   const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];

//   // Add a new expense row to the expenses table
//   const addExpense = () => {
//     if (!form.date || !form.item || !form.quantity || !form.category || !form.price) return; // Prevent adding if any field is empty
//     setExpenses([...expenses, { ...form, price: parseFloat(form.price) }]);
//     setForm({ date: "", item: "", quantity: "", category: "", price: "" }); // Reset form fields
//   };

//   // Add a new fund row to the funds table
//   const addFund = () => {
//     if (!fundForm.date || !fundForm.source || !fundForm.amount) return; // Prevent adding if any field is empty
//     setFunds([...funds, { ...fundForm, amount: parseFloat(fundForm.amount) }]);
//     setFundForm({ date: "", source: "", amount: "" }); // Reset form fields
//   };

//   // Compute totals
//   const totalExpense = expenses.reduce((sum, e) => sum + e.price, 0);
//   const totalFunds = funds.reduce((sum, f) => sum + f.amount, 0);
//   const balance = totalFunds - totalExpense; // Remaining balance

//   // Prepare data for pie chart: total expenses grouped by category
//   const chartData = categories.map((cat) => ({
//     name: cat,
//     value: expenses.filter((e) => e.category === cat).reduce((s, e) => s + e.price, 0),
//   }));

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <h1 className="text-3xl font-bold mb-4 text-center">🏠 Home Expense & Fund Tracker</h1>

//       {/* Tabs for navigation: Expenses, Funds, Summary */}
//       <Tabs defaultValue="expenses">
//         <TabsList className="mb-6 flex justify-center">
//           <TabsTrigger value="expenses">Expenses</TabsTrigger>
//           <TabsTrigger value="funds">Funds</TabsTrigger>
//           <TabsTrigger value="summary">Summary</TabsTrigger>
//         </TabsList>

//         {/* Expenses Tab */}
//         <TabsContent value="expenses">
//           <Card className="p-4 mb-6">
//             <h2 className="text-xl font-semibold mb-2">Add Expense</h2>
//             <div className="grid grid-cols-5 gap-2">
//               {/* Date input */}
//               <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />

//               {/* Item description input */}
//               <Input placeholder="Item description" value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} />

//               <Input placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({...form, quantity: e.target.value})} />

//               {/* Category dropdown */}
//               <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
//                 <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
//                 <SelectContent>
//                   {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
//                 </SelectContent>
//               </Select>

//               {/* Price input */}
//               <Input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />

//               {/* Add button */}
//               <Button onClick={addExpense}>Add</Button>
//             </div>
//           </Card>

//           {/* Expense Table */}
//           <Card>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Item</TableHead>
//                     <TableHead>Quantity</TableHead>
//                     <TableHead>Category</TableHead>
//                     <TableHead>Price</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {expenses.map((e, idx) => (
//                     <TableRow key={idx}>
//                       <TableCell>{e.date}</TableCell>
//                       <TableCell>{e.item}</TableCell>
//                       <TableCell>{e.quantity}</TableCell>
//                       <TableCell>{e.category}</TableCell>
//                       <TableCell>₹{e.price}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               {/* Subtotal of expenses */}
//               <div className="text-right font-semibold mt-2">Subtotal: ₹{totalExpense}</div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         {/* Funds Tab */}
//         <TabsContent value="funds">
//           <Card className="p-4 mb-6">
//             <h2 className="text-xl font-semibold mb-2">Add Fund</h2>
//             <div className="grid grid-cols-4 gap-2">
//               {/* Date input */}
//               <Input type="date" value={fundForm.date} onChange={(e) => setFundForm({ ...fundForm, date: e.target.value })} />

//               {/* Source input (Salary, Person X, etc.) */}
//               <Input placeholder="Source (Salary/X/Y)" value={fundForm.source} onChange={(e) => setFundForm({ ...fundForm, source: e.target.value })} />

//               {/* Amount input */}
//               <Input type="number" placeholder="Amount" value={fundForm.amount} onChange={(e) => setFundForm({ ...fundForm, amount: e.target.value })} />

//               {/* Add button */}
//               <Button onClick={addFund}>Add</Button>
//             </div>
//           </Card>

//           {/* Fund Table */}
//           <Card>
//             <CardContent>
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Date</TableHead>
//                     <TableHead>Source</TableHead>
//                     <TableHead>Amount</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {funds.map((f, idx) => (
//                     <TableRow key={idx}>
//                       <TableCell>{f.date}</TableCell>
//                       <TableCell>{f.source}</TableCell>
//                       <TableCell>₹{f.amount}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//               {/* Total of all funds */}
//               <div className="text-right font-semibold mt-2">Total Funds: ₹{totalFunds}</div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         {/* Summary Tab */}
//         <TabsContent value="summary">
//           <Card className="p-6">
//             <h2 className="text-xl font-bold mb-4">📊 Monthly Summary</h2>
//             <div className="grid md:grid-cols-2 gap-6">
//               {/* Summary numbers */}
//               <div>
//                 <p className="text-lg">Total Funds: <span className="font-semibold">₹{totalFunds}</span></p>
//                 <p className="text-lg">Total Expenses: <span className="font-semibold">₹{totalExpense}</span></p>
//                 <p className="text-lg">Balance: <span className={`font-semibold ${balance < 0 ? 'text-red-500' : 'text-green-600'}`}>₹{balance}</span></p>
//               </div>

//               {/* Pie chart visualization of expenses */}
//               <div className="flex justify-center">
//                 <PieChart width={300} height={300}>
//                   <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
//                     {chartData.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip />
//                   <Legend />
//                 </PieChart>
//               </div>
//             </div>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./components/ui/table";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Progress } from "./components/ui/progress";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";

// Small helper to format currency consistently across the app
const formatINR = (n) => `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

// Animated number component: smoothly counts from previous value to next using Framer Motion
function AnimatedAmount({ value, className }) {
  const motionValue = useMotionValue(value); // Initialize with value
  const rounded = useTransform(motionValue, (latest) => Math.round(latest * 100) / 100);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    // Animate only when value changes
    const controls = animate(motionValue, value, { duration: 0.6, ease: "easeOut" });
    return () => controls.stop();
  }, [value, motionValue]);

  useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => unsub();
  }, [rounded]);

  return <span className={className}>{formatINR(display)}</span>;
}

export default function ExpenseTracker() {
  // Error and success state
  const [expenseError, setExpenseError] = useState('');
  const [fundError, setFundError] = useState('');
  const [categoryList, setCategoryList] = useState(["Food", "Clothes", "Recharges", "Bills", "Travel", "Other"]);
  const [newCategory, setNewCategory] = useState("");
  // Auth state
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  // ======= STATE =======
  // Expense rows (each includes which fund it was paid from)
  const [expenses, setExpenses] = useState([]);

  // Funds ledger (total amounts available per source)
  const [funds, setFunds] = useState([]);
  // Fetch expenses and funds from backend
  useEffect(() => {
    if (!token) {
      navigate('/home');
      return;
    }
    fetch('/api/expenses', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setExpenses(data));
    fetch('/api/funds', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setFunds(data));
  }, [token]);

  // Form state for adding a new expense
  const [form, setForm] = useState({
    date: "",
    item: "",
    quantity: "", // Now a text field
    category: "",
    unitPrice: "",
    fundSource: "",
  });

  // Form state for adding a new fund entry
  const [fundForm, setFundForm] = useState({
    date: "",
    source: "",
    amount: "",
  });

  // Optional month filter (defaults to current month). Keeps subtotal "for a month only".
  const today = new Date();
  const [monthFilter, setMonthFilter] = useState(
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}` // e.g., 2025-08
  );

  // Predefined categories for expenses
  const categories = categoryList;

  // Colors for pie chart slices
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A", "#7755EE"];

  // ======= ACTIONS =======
  // Add a new expense row
  const addExpense = async () => {
    setExpenseError("");
    const { date, item, quantity, category, unitPrice, fundSource } = form;
    if (!date || !item || !quantity || !category || !unitPrice) {
      setExpenseError("Please fill all fields.");
      return;
    }
    try {
      const res = await fetch('/api/expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          date,
          title: item,
          amount: parseFloat(unitPrice),
          category,
          quantity,
          fundSource
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setExpenseError(data.error || data.message || 'Failed to add expense');
        return;
      }
      setExpenses(prev => [data, ...prev]);
      setForm({ date: "", item: "", quantity: "", category: "", unitPrice: "", fundSource: form.fundSource });
    } catch (err) {
      setExpenseError("Network error");
    }
  };

  // Add a new fund row to the funds table
  const addFund = async () => {
    setFundError("");
    const { date, source, amount } = fundForm;
    if (!date || !source || !amount) {
      setFundError("Please fill all fields.");
      return;
    }
    try {
      const res = await fetch('/api/funds', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ date, source, amount: parseFloat(amount) })
      });
      const data = await res.json();
      if (!res.ok) {
        setFundError(data.error || data.message || 'Failed to add fund');
        return;
      }
      setFunds(prev => [data, ...prev]);
      setFundForm({ date: "", source: "", amount: "" });
      setForm((f) => ({ ...f, fundSource: f.fundSource || source }));
    } catch (err) {
      setFundError("Network error");
    }
  };

  // ======= DERIVED DATA =======
  // Filter expenses by selected month (YYYY-MM). This keeps the table subtotal monthly.
  const filteredExpenses = useMemo(() => {
    // Sort by date descending
    return expenses
      .filter((e) => e.date.startsWith(monthFilter))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses, monthFilter]);

  // Totals for the selected month
  const totalExpense = filteredExpenses.reduce((sum, e) => sum + e.total, 0);

  // Total funds overall (funds are usually monthly/one-off top-ups; not filtered by month by default)
  const totalFunds = funds.reduce((sum, f) => sum + f.amount, 0);
  const balance = totalFunds - expenses.reduce((s, e) => s + e.total, 0); // overall remaining across all funds

  // Category-wise data for the chart (for selected month)
  const chartData = categories.map((cat) => ({
    name: cat,
    value: filteredExpenses.filter((e) => e.category === cat).reduce((s, e) => s + e.total, 0),
  })).filter((d) => d.value > 0);

  // Compute per-fund utilization: { source, allocated, spent, left }
  const fundStatus = useMemo(() => {
    // Aggregate allocations
    const allocations = funds.reduce((acc, f) => {
      acc[f.source] = (acc[f.source] || 0) + f.amount;
      return acc;
    }, {});

    // Aggregate spending per fund (all time; could be month-filtered if desired)
    const spending = expenses.reduce((acc, e) => {
      const key = e.fundSource || "Unassigned";
      acc[key] = (acc[key] || 0) + e.total;
      return acc;
    }, {});

    const sources = Array.from(new Set([...Object.keys(allocations), ...Object.keys(spending)]));

    return sources.map((src) => {
      const allocated = allocations[src] || 0;
      const spent = spending[src] || 0;
      return {
        source: src,
        allocated,
        spent,
        left: allocated - spent,
        pct: allocated > 0 ? Math.min(100, Math.max(0, (spent / allocated) * 100)) : 0,
      };
    });
  }, [funds, expenses]);

  // ======= UI =======
  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Title with subtle money-themed float animation */}
      <motion.h1
        className="text-3xl font-bold mb-4 text-center"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 60 }}
      >
        🏠 Home Expense & Fund Tracker
      </motion.h1>

      {/* Logout and Add Category buttons */}
      <div className="flex justify-end gap-2 mb-4">
        <Button onClick={() => {
          localStorage.removeItem('token');
          navigate('/');
        }} className="bg-gradient-to-r from-pink-400 to-purple-500 text-white">Logout</Button>
        <Input
          placeholder="New Category"
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
          className="w-40"
        />
        <Button onClick={() => {
          if (newCategory && !categoryList.includes(newCategory)) {
            setCategoryList([...categoryList, newCategory]);
            setNewCategory("");
          }
        }} className="bg-gradient-to-r from-purple-500 to-pink-400 text-white">Add Category</Button>
      </div>
      {/* Month filter keeps the table subtotal to a single month */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-sm text-muted-foreground">Month:</span>
        <Input
          type="month"
          value={monthFilter}
          onChange={(e) => setMonthFilter(e.target.value)}
          className="w-44"
        />
      </div>

      {/* Tabs for navigation: Expenses, Funds, Summary */}
      <Tabs defaultValue="expenses">
        <TabsList className="mb-6 flex justify-center">
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="funds">Funds</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
        </TabsList>

        {/* Expenses Tab */}
        <TabsContent value="expenses">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            {expenseError && <div className="text-red-500 text-center mb-2">{expenseError}</div>}
            <Card className="p-4 mb-6">
              <h2 className="text-xl font-semibold mb-2">Add Expense</h2>
              {/* Responsive grid; 6 columns on wider screens */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
                {/* Date */}
                <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />

                {/* Item description */}
                <Input placeholder="Item description" value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} />

                {/* Quantity (text field) */}
                <Input placeholder="Quantity (e.g. 1kg, 1ltr, 1pcs)" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />

                {/* Category */}
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>

                {/* Unit Price */}
                <Input type="number" placeholder="Unit Price" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />

                {/* Fund selector: pick which fund pays */}
                <Select value={form.fundSource} onValueChange={(v) => setForm({ ...form, fundSource: v })}>
                  <SelectTrigger><SelectValue placeholder={funds.length ? "Select Fund" : "No funds yet"} /></SelectTrigger>
                  <SelectContent>
                    {/* Allow unassigned in case user wants to log before adding funds */}
                    <SelectItem value="Unassigned">Unassigned</SelectItem>
                    {funds.map((f, i) => (
                      <SelectItem key={`${f.source}-${i}`} value={f.source}>{f.source}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Add button */}
                <Button onClick={addExpense} className="md:col-span-6">Add</Button>
              </div>
            </Card>

            {/* Expense Table */}
            <Card>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Unit Price</TableHead>
                      <TableHead>Fund</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence initial={false}>
                      {filteredExpenses.map((e, idx) => (
                        <motion.tr
                          key={`${e.item}-${idx}-${e.date}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="border-b"
                        >
                          <TableCell>{e.date}</TableCell>
                          <TableCell>{e.item}</TableCell>
                          <TableCell>{e.quantity}</TableCell>
                          <TableCell>{e.category}</TableCell>
                          <TableCell>{formatINR(e.unitPrice)}</TableCell>
                          <TableCell>{e.fundSource || "Unassigned"}</TableCell>
                          <TableCell className="font-medium">{formatINR(e.total)}</TableCell>
                          <TableCell>
                            <Button variant="destructive" size="sm" onClick={() => {
                              const expenseId = filteredExpenses[idx]._id;
                              fetch(`/api/expenses/${expenseId}`, {
                                method: 'DELETE',
                                headers: { Authorization: `Bearer ${token}` }
                              })
                                .then(() => setExpenses(expenses.filter((e) => e._id !== expenseId)));
                            }}>Delete</Button>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
                {/* Subtotal of expenses for the selected month with animated amount */}
                <div className="text-right font-semibold mt-2">
                  Subtotal ({monthFilter}): <AnimatedAmount value={totalExpense} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Funds Tab */}
        <TabsContent value="funds">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            {fundError && <div className="text-red-500 text-center mb-2">{fundError}</div>}
            <Card className="p-4 mb-6">
              <h2 className="text-xl font-semibold mb-2">Add Fund</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {/* Date */}
                <Input type="date" value={fundForm.date} onChange={(e) => setFundForm({ ...fundForm, date: e.target.value })} />

                {/* Source (Salary, Person X, etc.) */}
                <Input placeholder="Source (Salary / X / Y)" value={fundForm.source} onChange={(e) => setFundForm({ ...fundForm, source: e.target.value })} />

                {/* Amount */}
                <Input type="number" placeholder="Amount" value={fundForm.amount} onChange={(e) => setFundForm({ ...fundForm, amount: e.target.value })} />

                {/* Add button */}
                <Button onClick={addFund}>Add</Button>
              </div>
            </Card>

            {/* Funds Table */}
            <Card className="mb-6">
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {funds.map((f, idx) => (
                      <TableRow key={`${f.source}-${idx}`}>
                        <TableCell>{f.date}</TableCell>
                        <TableCell>{f.source}</TableCell>
                        <TableCell>{formatINR(f.amount)}</TableCell>
                        <TableCell>
                          <Button variant="destructive" size="sm" onClick={() => {
                            const fundId = funds[idx]._id;
                            fetch(`/api/funds/${fundId}`, {
                              method: 'DELETE',
                              headers: { Authorization: `Bearer ${token}` }
                            })
                              .then(() => setFunds(funds.filter((f) => f._id !== fundId)));
                          }}>Delete</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {/* Total of all funds with animation */}
                <div className="text-right font-semibold mt-2">
                  Total Funds: <AnimatedAmount value={totalFunds} />
                </div>
              </CardContent>
            </Card>

            {/* Per-Fund Status: allocated vs spent vs left */}
            <div className="grid md:grid-cols-2 gap-4">
              {fundStatus.map((fs) => (
                <Card key={fs.source}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-semibold">{fs.source}</div>
                      {/* Money sparkle animation on positive left */}
                      <motion.div
                        initial={{ scale: 0.95, opacity: 0.6 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ repeat: Infinity, repeatType: "mirror", duration: 1.6, ease: "easeInOut" }}
                        className={`text-sm ${fs.left >= 0 ? 'text-green-600' : 'text-red-600'}`}
                      >
                        {fs.left >= 0 ? "▲" : "▼"} <AnimatedAmount value={Math.abs(fs.left)} /> left
                      </motion.div>
                    </div>

                    <div className="text-sm text-muted-foreground mb-2">
                      Allocated: {formatINR(fs.allocated)} · Spent: {formatINR(fs.spent)}
                    </div>

                    <Progress value={Math.min(100, fs.pct)} />
                    <div className="flex justify-between text-xs mt-1">
                      <span>0%</span>
                      <span>{Math.round(fs.pct)}%</span>
                      <span>100%</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        {/* Summary Tab */}
        <TabsContent value="summary">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">📊 Monthly Summary</h2>
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Summary numbers with animated amounts */}
                <div className="space-y-2">
                  <div className="text-lg">Total Funds: <span className="font-semibold"><AnimatedAmount value={totalFunds} /></span></div>
                  <div className="text-lg">Total Expenses ({monthFilter}): <span className="font-semibold"><AnimatedAmount value={totalExpense} /></span></div>
                  <div className="text-lg">Overall Balance: <span className={`font-semibold ${balance < 0 ? 'text-red-500' : 'text-green-600'}`}><AnimatedAmount value={balance} /></span></div>
                </div>

                {/* Pie chart visualization of category spend for selected month */}
                <div className="flex justify-center">
                  <PieChart width={320} height={320}>
                    <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </div>
              </div>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
