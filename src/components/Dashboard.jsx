import React from "react";
import { Laptop, Watch, Smartphone } from "lucide-react";

const data = [
  { name: "Laptop", category: "laptop", count: 120, icon: Laptop },
  { name: "Watches", category: "watches", count: 80, icon: Watch },
  { name: "Mobiles", category: "mobiles", count: 150, icon: Smartphone },
];

const Dashboard = () => {
  return (
    <div className="mt-20 flex flex-wrap justify-center gap-6">
      {data.map((item, index) => (
        <Card
          key={index}
          name={item.name}
          category={item.category}
          count={item.count}
          Icon={item.icon}
        />
      ))}
    </div>
  );
};

export default Dashboard;

export const Card = ({ name, category, count, Icon }) => {
  return (
    <div className="
      w-[300px] h-[200px] p-6 rounded-2xl shadow-xl 
      bg-gradient-to-br from-white to-gray-100
      border border-gray-200
      hover:shadow-2xl hover:scale-[1.03]
      transition-all duration-300 cursor-pointer
      flex flex-col justify-between
    ">
      <div>
        <div className="flex items-center gap-3 mb-2">
          {Icon && <Icon size={28} className="text-gray-700" />}
          <h2 className="font-bold text-2xl text-gray-800">{name}</h2>
        </div>
        <p className="text-gray-500 text-sm capitalize">{category}</p>
      </div>

      <div className="mt-4">
        <p className="text-gray-700 font-semibold text-lg">
          Total Items: <span className="text-blue-600">{count}</span>
        </p>
      </div>
    </div>
  );
};
