import ProductCard from "./ProductCard";
import MobileImage from '../assets/images/mobile.jpg'
import LaptopImage from '../assets/images/laptop.jpg'
import Button from "./Button/Button";
import { useState } from "react";
import AddProductForm from "./Forms/AddProductForm";
// Example Data for a Laptop and a Mobile
const laptopData = [{
    imageSrc: LaptopImage, // Replace with a real path or leave empty
    name: 'XPS 15 Premium',
    brand: 'Dell',
    color: 'Silver',
    size: '15.6"',
    type: 'Laptop',
    model: '9520',
    category: 'Ultrabook',
    price: '$1,999'
},
{
    imageSrc: LaptopImage, // Replace with a real path or leave empty
    name: 'XPS 15 Premium',
    brand: 'Dell',
    color: 'Silver',
    size: '15.6"',
    type: 'Laptop',
    model: '9520',
    category: 'Ultrabook',
    price: '$1,999'
}, {
    imageSrc: LaptopImage, // Replace with a real path or leave empty
    name: 'XPS 15 Premium',
    brand: 'Dell',
    color: 'Silver',
    size: '15.6"',
    type: 'Laptop',
    model: '9520',
    category: 'Ultrabook',
    price: '$1,999'
}, {
    imageSrc: LaptopImage, // Replace with a real path or leave empty
    name: 'XPS 15 Premium',
    brand: 'Dell',
    color: 'Silver',
    size: '15.6"',
    type: 'Laptop',
    model: '9520',
    category: 'Ultrabook',
    price: '$1,999'
}
];

const mobileData = [{
    imageSrc: MobileImage, // Replace with a real path or leave empty
    name: 'Galaxy Z-Fold 5',
    brand: 'Samsung',
    color: 'Phantom Black',
    size: '7.6" (Foldable)',
    type: 'Mobile',
    model: 'F946U',
    category: 'Smartphone',
    price: '$1,799'
},
{
    imageSrc: MobileImage, // Replace with a real path or leave empty
    name: 'Galaxy Z-Fold 5',
    brand: 'Samsung',
    color: 'Phantom Black',
    size: '7.6" (Foldable)',
    type: 'Mobile',
    model: 'F946U',
    category: 'Smartphone',
    price: '$1,799'
},
{
    imageSrc: MobileImage, // Replace with a real path or leave empty
    name: 'Galaxy Z-Fold 5',
    brand: 'Samsung',
    color: 'Phantom Black',
    size: '7.6" (Foldable)',
    type: 'Mobile',
    model: 'F946U',
    category: 'Smartphone',
    price: '$1,799'
},
{
    imageSrc: MobileImage, // Replace with a real path or leave empty
    name: 'Galaxy Z-Fold 5',
    brand: 'Samsung',
    color: 'Phantom Black',
    size: '7.6" (Foldable)',
    type: 'Mobile',
    model: 'F946U',
    category: 'Smartphone',
    price: '$1,799'
}
]
const Products = () => {
    const [showForm, setShowForm] = useState(false)
    console.log('showForm', showForm)
    return (
    
    <div className="mt-20">
       {
        showForm ? <AddProductForm setShowForm={setShowForm}/> : (
       <>
        <div className="px-3 pb-3">
            <Button
                label="Add New Product"
                bgcolor="bg-[#1E293B] hover:bg-[#334155]"
                color="text-white"
                type="button"
                onClick={() => setShowForm(true)}
            />

        </div>
        <div
            className="
            w-full 
            py-12 
            px-4 
            grid 
            gap-2
            // Default 1 column on xs/sm (mobile)
            grid-cols-1 
            // 3 columns on medium screens and up (md:)
            md:grid-cols-2
            // 4 columns on large screens and up (lg:)
            lg:grid-cols-3
        "
            style={{ backgroundColor: '#0F172A' }}
        >
            {[...(laptopData || []), ...(mobileData || [])].map((prod, index) => (
                <ProductCard key={index} product={prod} />
            ))}
        </div>
        </>
       )}
    </div>
)};
export default Products