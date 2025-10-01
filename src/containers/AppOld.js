import React, {Component} from 'react';
import CardList  from '../components/CardList'
import {robots}  from '../robots';
import SearchBox from '../components/SearchBox';
import './App.css'

class AppOld extends Component {
    constructor() {
        super();
        this.state = {
            robots: robots,
            searchField: ''
        }
    }

    onSearchChange = (event) => {
        this.setState({searchField:event.target.value})
    }
    render() {
        const filteredRobots = this.state.robots.
            filter(r => 
                r.name.toLowerCase().includes(
                    this.state.searchField.toLowerCase()));
       return(
         <div className='tc'>
            <h1 className='f1'>Robos List</h1>
            <SearchBox  searchChange ={this.onSearchChange}/>
            <CardList robots = {filteredRobots} />
        </div>
       )
    };
}

export default AppOld;