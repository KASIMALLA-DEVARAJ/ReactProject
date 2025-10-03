import styles from './Nav.module.css';
import Incident from './Incident.jsx';
import Welcome from '../class/Welcome.jsx';
import data from '../assets/incidents.json'
import IncidentList from './IncidentList.jsx'
import { useReducer,useState } from 'react';
import {Routes, Route, Link} from 'react-router-dom';


function incidentReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [action.payload, ...state];
    case 'DELETE':
      return state.filter(incident => incident.incident_id !== action.payload);
    default:
      return state;
  }
}

const Nav = ({toggleDarkmode})=>{

  // function handleClick(e){
  //     setPage(e.target.innerText);
  // }
  // const [page,setPage] = useState('Home');

  //    const [incidents, setIncidents] = useState(data);

  // function handleDelete(id) {
  //   setIncidents(prev => prev.filter(incident => incident.incident_id !== id));
  // }

  // function onAdd(newIncident) {
  //   setIncidents(prev => [newIncident, ...prev]);
  // }

  const [incidents, dispatch] = useReducer(incidentReducer, data);


    
  function handleDelete(id) {
    dispatch({ type: 'DELETE', payload: id });
  }

  function onAdd(newIncident) {
    dispatch({ type: 'ADD', payload: newIncident });
  }


  
    
  // let content;
  // if (page === 'Home') {
  //   content = <Welcome />;
  // } else {
  //   content = (
  //     <IncidentList
  //       incidents={incidents}
  //       handleDelete={handleDelete}
  //       onAdd={onAdd}
  //     />
  //   );
  // } 

    return(
        <>
        <nav className={styles.nav}>
            <ul className={styles.ul}>
                {/* <li className={styles.li}><a href="#" onClick={handleClick}>Home</a></li>
                <li className={styles.li}><a href="#" onClick={handleClick}>Incidents</a></li> */}

                <li><Link to='/' className={styles.li}>Home</Link></li>
                <li><Link to='/incidents' className={styles.li}>Incidents</Link></li>
                <li className={styles.li}><button onClick={toggleDarkmode}>Toggle Darkmode</button></li>
            </ul>


            <Routes>
              <Route path='/' element={<Welcome/>}/>
              <Route path='/incidents' element= {<IncidentList incidents={incidents}handleDelete={handleDelete} onAdd={onAdd}/>}/>
            </Routes>
            
            
        </nav>
        </>
    )

}

export default Nav;