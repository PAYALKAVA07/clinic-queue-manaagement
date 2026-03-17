import { useEffect, useState } from "react";
import { getQueue } from "../services/queueService";

function Queue(){

    const [queue, setQueue] = useState([]);

    useEffect(() => {
        loadQueue();
    }, []);

    const loadQueue = async () => {
        try {
            const res = await getQueue();
            setQueue(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container mt-3">
            <h4>Queue</h4>
            {queue.map((patient) => (
                <div key={patient.id} className="card p-2 mb-2 shadow-sm">
                    {patient.name} - <b>{patient.status}</b>
                </div>
            ))}
        </div>
    );
}

export default Queue;