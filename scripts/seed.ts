import {activityLogs,currentUser,members,rules,stashItems,taskProgress,weeklyTasks} from '../lib/demo-data';
console.log(JSON.stringify({users:[currentUser],members,weeklyTasks,taskProgress,stashItems,rules,activityLogs,settings:{cartelName:'STEFANOS CARTEL',logoUrl:'',primaryColor:'#059669',supremeAdminUid:'admin-demo',updatedAt:new Date().toISOString()}},null,2));
