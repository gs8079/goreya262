import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Order } from './pages/Order';
import { Service } from './pages/Service';
import { MyPage } from './pages/MyPage';
import { Admin } from './pages/Admin';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<Order />} />
        <Route path="/service" element={<Service />} />
        <Route path="/my" element={<MyPage />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Layout>
  );
}

export default App;
