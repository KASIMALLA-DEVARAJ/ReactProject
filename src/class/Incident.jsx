import styles from './Incident.module.css'
import IncidentList from './IncidentList';
import data from '../assets/incidents.json'
import {Button} from '@mui/material';

const Incident = ({incident,handleDelete}) =>{

    const {incident_id,title,status,priority}=incident;

    

    return(
        <>
        
            <div className={styles.div}>
                ID:{incident_id}<br/>
                Title:{title} <br/>
                Status:{status} <br/>
                Property:{priority} <br/>
                {/* <button type='button' onClick={()=>handleDelete(incident_id)}>Delete</button> */}
                <div className={styles.btn}>
                <Button variant='contained' color='error' type='button' onClick={()=>handleDelete(incident_id)}>Delete</Button>
                </div>
            </div>
        
        </>

    );
}
export default Incident;