import React, { useState } from 'react'

const Home = () => {
    const [orders] = useState([
        {
            id: 1,
            customer: "Анна Иванова",
            service: "Стрижка",
            time: "09:00",
            price: "2500"
        },
        {
            id: 2,
            customer: "Мария Петрова", 
            service: "Окрашивание",
            time: "11:30",
            price: "4500"
        },
        {
            id: 3,
            customer: "Елена Сидорова",
            service: "Маникюр", 
            time: "14:00",
            price: "1800"
        },
        {
            id: 4,
            customer: "Ольга Козлова",
            service: "Массаж",
            time: "16:30", 
            price: "3200"
        },
        {
            id: 5,
            customer: "Наталья Волкова",
            service: "Педикюр",
            time: "18:00",
            price: "2000"
        }
    ])

    return (
        <div className='min-h-screen bg-white p-8'>
            <div className='max-w-2xl mx-auto'>
                <h1 className='text-2xl font-light text-gray-900 mb-8 text-center'>
                    Записи на сегодня
                </h1>
                
                <div className='space-y-1'>
                    {orders.map((order) => (
                        <div key={order.id} className='flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0'>
                            <div className='flex items-center gap-8'>
                                <span className='text-lg font-mono text-gray-900 w-16'>
                                    {order.time}
                                </span>
                                <div>
                                    <div className='text-gray-900 font-medium'>
                                        {order.customer}
                                    </div>
                                    <div className='text-sm text-gray-500'>
                                        {order.service}
                                    </div>
                                </div>
                            </div>
                            <div className='text-gray-900 font-mono'>
                                {order.price} ₽
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className='mt-12 pt-8 border-t border-gray-200 text-center'>
                    <div className='text-sm text-gray-500 mb-2'>
                        Всего записей: {orders.length}
                    </div>
                    <div className='text-lg font-mono text-gray-900'>
                        {orders.reduce((sum, order) => sum + parseInt(order.price), 0).toLocaleString()} ₽
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home