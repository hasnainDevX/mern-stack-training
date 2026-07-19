import {addNewPlayer, getPlayers, getPlayerWithId, updatePlayer, deletePlayer} from "../controllers/playerControllers.js";

const routes = (app) => {
    app.route('/players')
    .post(addNewPlayer) // POST Endpoint
    .get(getPlayers); // GET Endpoint

    app.route('/player/:playerId')
    .get(getPlayerWithId) // GET Endpoint for a specific player by ID
    .put(updatePlayer)
    .delete(deletePlayer); // DELETE Endpoint for a specific player by ID

};


export default routes;
