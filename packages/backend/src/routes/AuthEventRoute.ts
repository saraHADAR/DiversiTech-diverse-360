//import { Router } from 'express';
import { handleAuthEvent } from '../controllers/AuthEventController'; 
//import express from 'express';
import express, { Router } from 'express';

const router: Router = express.Router();
//const router = express.Router();
//const router: Router = Router();
console.log("📥 Received auth event 1")
router.post('/', handleAuthEvent);
console.log("📥 Received auth event 2")
export default router;
// import express from 'express';
// import { getHeatmapData, getHourlyCounts, getUserSessions } from '../controllers/supabaseRetrieveController';

// const router = express.Router();

// router.get('/auth-events/heatmap', getHeatmapData);
// router.get('/auth-events/hourly', getHourlyCounts);
// router.get('/auth-events/sessions', getUserSessions);

// export default router;
