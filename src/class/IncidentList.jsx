import data from '../assets/incidents.json';
import Incident from './Incident';
import styles from './Incident.module.css'
import { useState, useContext } from 'react';
import { ThemeContext } from './ThemeContext.js';


function IncidentList ({incidents, handleDelete, onAdd})  {

    const theme = useContext(ThemeContext);

    const incidentListClass =`${styles.container} ${theme ==='dark' ? styles.dark:''}`;


    const [form,setForm] = useState({
        incident_id:"",
        priority : "low",
        severity : "1",
        status   :"open"
    })

    function handleChange(e){
        const {name,value}=e.target;
        setForm(form =>({...form,[name] :value}))
    }

    function onSubmit(e){
        e.preventDefault();
        if(!form.incident_id.trim()){
            return alert("fill all fields");
        }

        onAdd(form);
        setForm({
            incident_id: "",
            priority: "low",
            severity: "1",
            status: "open",
        });

    }

    return (
        <>
        
        <form onSubmit={onSubmit} className={styles.form}>
            <label>Name:</label>
            <input name="incident_id" value={form.incident_id} placeholder='Enter Name' onChange={handleChange}></input>
            <label>Priority</label>
            <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
            </select>

            <label>Severity:</label>
            <select name="severity" value={form.severity} onChange={handleChange}>
                <option value="1">Low</option>
                <option value="2">Medium</option>
                <option value="3">High</option>
                <option value="4">Critical</option>
            </select>

            <label>Status:</label>
            <select name="status" value={form.status} onChange={handleChange}>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
            </select>

            
            <button type="submit">Add</button>

        </form>
        <div className={incidentListClass}>
        {incidents.map((incident, index) => (
            <Incident 
            key={incident.incident_id} incident={incident}
            handleDelete={handleDelete} 
           />
        ))}
        </div>
        </>

    )

}

export default IncidentList;