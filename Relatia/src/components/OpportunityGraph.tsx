import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';
import type { DealsQuantity } from '../models/dealsQuantity';
import { getDealsCount } from '../services/dealService';

const COLORS = ['#2563eb', '#7c3aed', '#f59e42', '#22c55e', '#ef4444'];

function OpportunityGraph() {
    const [dealsQuantity, setDealsQuantity] = useState<DealsQuantity | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchDealsCount() {
            setLoading(true);
            try {
                const data = await getDealsCount();
                setDealsQuantity(data);
            } catch (error) {
                setDealsQuantity(null);
            }
            setLoading(false);
        }
        fetchDealsCount();
    }, []);

    const data = dealsQuantity
        ? Object.entries(dealsQuantity)
            .filter(([_, value]) => value > 0)
            .map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }))
        : [];

    return (
        <div className="w-1/3 px-4">
            <h2 className="text-lg font-semibold mb-4">Deals Graph</h2>
            <div className="bg-white rounded-xl shadow-lg p-4 flex items-center justify-center">
                {loading ? (
                    <div className="text-gray-400">Loading...</div>
                ) : data.length === 0 ? (
                    <div className="text-gray-500 text-lg font-semibold">No deals created.</div>
                ) : (
                    <ResponsiveContainer width="100%" height={320}>
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="55%"
                                outerRadius={100}
                                label
                            >
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
}

export default OpportunityGraph;
