import './App.css'
import { Component } from 'react';
import { MissionControl } from './components/MissionControl';
import { ShipStatus } from './components/ShipStatus';
import { FuelSystem } from './components/FuelSystem';
import { EventLog } from './components/EventLog';

export class App extends Component{
    render(){
        return(
            <>
            <MissionControl/>
            </>
        )
    }
}
