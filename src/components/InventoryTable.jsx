import React, { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SiteContext } from '../context/SiteContext';
import * as XLSX from 'xlsx';

const InventoryPage = () => {
    const { id } = useParams();
    const { sites, updateSite } = useContext(SiteContext);
    const site = sites.find((s) => s.id === id);
    const [item, setItem] = useState('');
    const [quantity, setQuantity] = useState('');
    const [price, setPrice] = useState('');

    if (!site) return <div className="container mt-5">Site not found.</div>;


    const handleExport = () => {
        const worksheetData = site.inventory.map((item) => ({
            Material: item.item,
            Quantity: item.quantity,
            Price: item.price,
            Total: item.quantity * item.price,
        }));

        const worksheet = XLSX.utils.json_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Inventory');

        XLSX.writeFile(workbook, `${site.name}_Inventory.xlsx`);
    };

    const handleAdd = () => {
        if (!item || !quantity || !price) return;
        const newInventory = [...site.inventory, { item, quantity: +quantity, price: +price }];
        updateSite({ ...site, inventory: newInventory });
        setItem('');
        setQuantity('');
        setPrice('');
    };

    const total = site.inventory.reduce((acc, curr) => acc + curr.quantity * curr.price, 0);

    return (
        <div className="container mt-4">
            <h3>Inventory - {site.name}</h3>
            <div className="row mb-3">
                <div className="col">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Item"
                        value={item}
                        onChange={(e) => setItem(e.target.value)}
                    />
                </div>
                <div className="col">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />
                </div>
                <div className="col">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                </div>
                <div className="col">
                    <button className="btn btn-success w-100" onClick={handleAdd}>Add</button>
                </div>
            </div>

            <table className="table table-dark table-bordered">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {site.inventory.map((inv, index) => (
                        <tr key={index}>
                            <td>{inv.item}</td>
                            <td>{inv.quantity}</td>
                            <td>{inv.price}</td>
                            <td>{inv.quantity * inv.price}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan="3"><strong>Grand Total</strong></td>
                        <td><strong>{total}</strong></td>
                    </tr>
                </tfoot>
            </table>
            <button className="btn btn-success mt-3" onClick={handleExport}>
                Export to Excel
            </button>
        </div>
    );
};

export default InventoryPage;
