
    export class Config {
        static CONSTANTS: any;
        // Base API endpoints
        public static get BASE_POINT_API(): string {
         // return "https://inweaver-dev-function.azurewebsites.net/api/";
          return "https://inweaver-dev-function.azurewebsites.net/api/";
        }
        public static get BASE_URL(): string {
        //  return "http://localhost:4500/";
          // return "https://inweaver-dev-ui.azurewebsites.net/";
            return "https://inweaver-dev-ui.azurewebsites.net/home";
        }
      
        // Commented out GraphQL API (uncomment if needed)
        // public static get GRAPH_QL_API(): string {
        //   return APP_CONSTANTS.GRAPH_QL_API;
        // }
      
        // Base path for JSON files
        public static get BASE_POINT_JSON(): string {
          return 'assets/jsons/';
        }
      
        // API endpoints
        public static API: any = {
          // ===== LOGIN START ============================
          GET_PROFILE_CHANGE_OTP: Config.BASE_POINT_API + 'Account/Profile/SendOtp',
          VERIFY_PROFILE_CHANGE_OTP: Config.BASE_POINT_API + 'Account/Profile/VerifyOtp',
          GET_FAV_HOME: Config.BASE_POINT_API + 'User/Favourites/Get/Home',
          ADD_CONNECT: Config.BASE_POINT_API + 'User/Connections/Add',
          GET_FAV_FAV: Config.BASE_POINT_API + 'User/Favourites/Get/favourites',
          GET_CONNECTIONS: Config.BASE_POINT_API + 'User/Connections/Get/MyConnections',
          GET_STAKEHOLDER_DASHBOARD: Config.BASE_POINT_API + 'stakeholder/dashboard',
          GET_STAKEHOLDER_ACTION: Config.BASE_POINT_API +'StakeHolder/Connection/Update',
          GET_PROFILE: Config.BASE_POINT_API + 'Account/Profile',
          GET_CATEGORY_DETAILS: Config.BASE_POINT_API + 'Dashboard/Home',
           GET_DASHBOARD_FILTER: Config.BASE_POINT_API + 'Dashboard/Filter',
          GET_COUNTRY: Config.BASE_POINT_API + 'Config/Location/Country/List',
          GET_PROJECT_TYPE: Config.BASE_POINT_API +'Config/ProjectType/List',
          GET_PORTFOLIO_DETAILS: Config.BASE_POINT_API +'Config/StakeHolder/Get',
          GET_SERVICES_OFFERED: Config.BASE_POINT_API +'Config/ServicesOffered/List',
          ADD_STAKEHOLDER: Config.BASE_POINT_API + 'Moderator/StakeHolder/Add',
           UPDATE_PROFILE: Config.BASE_POINT_API + 'Account/UpdateProfile',
          GET_STATE: Config.BASE_POINT_API + 'Config/Location/State/List/',
          GET_CITY: Config.BASE_POINT_API + 'Config/Location/City/List/',
          GET_SERVICE_PROVIDER: Config.BASE_POINT_API + 'Config/StakeHolderType/Get',
        //  GET_USERID_SEND_OTP: Config.BASE_POINT_API + 'Dashboard/HomeSorted',
         GET_USERID_SEND_OTP: Config.BASE_POINT_API + 'generateOTP',
       
        GET_PROFILE_OTP: Config.BASE_POINT_API + 'Profile/VerifyOtp',
          VERIFY_OTP: Config.BASE_POINT_API + 'login',
          ADD_TO_FAVORITES: Config.BASE_POINT_API + 'User/Favourites/Add',
          // Add more endpoints as needed
        };
      
        // JSON file paths
        public static JSON: any = {
          LOGIN_JSON: Config.BASE_POINT_JSON + 'login.json',
          // Add more JSON file paths as needed
        };
      }
      
