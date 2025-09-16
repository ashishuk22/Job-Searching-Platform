import {Routes,Route} from 'react-router-dom';
import Home from './component/Home';
import Jobs  from './component/Jobs';
import Login from './component/Login';
import NotFound from './component/Notfound';
import Protectedroute from './component/protectedRoute';
import DisplayJobsitemDetails from './component/JobsitemsDetails';
import Logout from './component/LogOut';

const App = ()=> (
  <Routes>

          <Route path="/" element={<Protectedroute Component={Home}/>}></Route>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/jobs" element={<Protectedroute Component={Jobs}/>}></Route>
          <Route path="/jobs/:id" element={<Protectedroute Component={DisplayJobsitemDetails}/>}></Route>
          <Route path="/logout" element={<Logout/>} />
          <Route path="/*" element={<NotFound/>}></Route>

  </Routes>
)

export default App;