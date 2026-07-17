import {addNewPlayer, getPlayers} from "../controllers/playerControllers.js";

const routes = (app) => {
    app.route('/players')
    .post(addNewPlayer) // POST Endpoint
    .get(getPlayers); // GET Endpoint
};


export default routes;