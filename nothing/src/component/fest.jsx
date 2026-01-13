import React from "react";
const ListItem = ({item,isIncluded}) => {

       return <li>{item}{isIncluded ? "":"❌"}</li>       
    }

export const Fest = () => {
    return(
        <section>
            <h1>Tech Fest details</h1>
            <ul>
                <ListItem
                item = 'campus visit'
                isIncluded = {true}
                />
                <ListItem
                item = 'exhibition'
                isIncluded = {true}
                />
                <ListItem
                item = 'DJ party'
                isIncluded = {true}
                />
                <ListItem
                item = 'Ideathon'
                isIncluded = {false}
                />
                <ListItem
                item = 'Hackathon'
                isIncluded = {false}
                />
                <ListItem
                item = 'WorkShops'
                isIncluded = {false}
                />
                <ListItem
                item = 'Events'
                isIncluded = {false}
                />

            </ul>
        </section>
    )
}