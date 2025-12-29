"use client";
import React, { useState } from "react";
import { CodeBlock } from "./ui/code-block";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const tabs = [
    {
        value: "react",
        label: "React Component",
        language: "jsx",
        filename: "UserCard.jsx",
        highlightLines: [9, 13, 14, 18],
        code: `const UserCard = ({ user }) => {
  const [likes, setLikes] = React.useState(0);

  const handleLike = () => {
    setLikes(prev => prev + 1);
  };

  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <div className="flex items-center gap-4">
         <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
         <div>
            <h3 className="font-bold">{user.name}</h3>
            <p className="text-gray-500">{user.role}</p>
         </div>
      </div>
      <div className="mt-4 flex justify-between items-center">
         <span>{likes} Likes</span>
         <button 
           onClick={handleLike}
           className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
         >
           Like
         </button>
      </div>
    </div>
  );
};`,
    },
    {
        value: "python",
        label: "Python Data Processing",
        language: "python",
        filename: "process_data.py",
        highlightLines: [5, 8, 12],
        code: `import pandas as pd
import numpy as np

def process_sales_data(file_path):
    # Load the dataset
    df = pd.read_csv(file_path)
    
    # Calculate daily revenue
    df['revenue'] = df['quantity'] * df['price']
    
    # Group by product and sum revenue
    summary = df.group_by('product_id')['revenue'].sum().reset_index()
    
    # Filter high performing products
    top_products = summary[summary['revenue'] > 1000]
    
    return top_products.sort_values('revenue', ascending=False)
`,
    },
    {
        value: "node",
        label: "Node.js API",
        language: "javascript",
        filename: "routes.js",
        highlightLines: [8, 15, 22],
        code: `const express = require('express');
const router = express.Router();
const authInfo = require('../middleware/auth');

// Protected route to get user profile
router.get('/profile', authInfo, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;`,
    },
];

export function CodeBlockDemo() {
    const [activeTab, setActiveTab] = useState(tabs[0]);

    return (
        <div className="max-w-6xl mx-auto w-full px-0 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-3 flex flex-row md:flex-col flex-wrap gap-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab.value}
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                "relative px-4 py-3 rounded-xl text-sm font-medium transition-colors outline-none w-full text-left flex items-center justify-start",
                                activeTab.value === tab.value
                                    ? "text-white"
                                    : "text-gray-600 hover:text-gray-900 bg-gray-100 dark:bg-gray-800"
                            )}
                        >
                            {activeTab.value === tab.value && (
                                <motion.div
                                    layoutId="active-tab"
                                    className="absolute inset-0 bg-[#16205e] rounded-xl"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="md:col-span-9">
                    <motion.div
                        key={activeTab.value}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <CodeBlock
                            language={activeTab.language}
                            filename={activeTab.filename}
                            highlightLines={activeTab.highlightLines}
                            code={activeTab.code}
                        />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
