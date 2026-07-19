import mongoose from "mongoose";
import {PlayerSchema} from "../models/playerModel.js";

const Player = mongoose.model("Player", PlayerSchema); // Create a model using the PlayerSchema, where its an act as blueprint or a template


export const addNewPlayer = async (req, res) => {
    let newPlayer = new Player(req.body); // instance object of that model that creates new payer using request body data.

    try{
        const player = await newPlayer.save(); // Save the new player to the db using the save() method, which is an asynchronous operation that returns a promise.
        res.status(201).json(player); // Send a JSON response of the saved player data
        console.log("Player added successfully:", player);
    } catch (err) {
        res.status(400).json({message: err.message}); // Send a JSON response with a status code of 400 (Bad Request) and an error message if there was an error during the save operation
        console.error("Error adding player:", err);
    }
}

export const getPlayers = async (req, res) => {
    try{ 
        const players = await Player.find({}); // find all players in the database using the find() method. The empty object {} as the first argument means we want to retrieve all documents.
        res.status(200).json(players);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}

export const getPlayerWithId = async (req, res)=>{
    try{
        const player = await Player.findById(req.params.playerId);
        if (!player) {
            return res.status(404).json({message: "Player not found"});
        }
        res.status(200).json(player);
    }catch(err){
        res.status(500).json({message: err.message});
    }
}

export const updatePlayer = async (req, res)=> {
    try{
        const player = await Player.findOneAndUpdate({_id: req.params.playerId}, req.body, {new: true});
        if (!player) {
            return res.status(404).json({message: "Player not found"});
        }
        res.status(200).json(player);

    }catch(err){
        res.status(500).json({message: err.message});
    }

}

export const deletePlayer = async (req, res) => {
    try{
        const player = await Player.findByIdAndDelete(req.params.playerId);
        if (!player) {
            return res.status(404).json({message: "Player not found"});
        }
        res.status(200).json({message: "Player deleted successfully"});
    }catch(err){
        res.status(500).json({message: err.message});
    }
}