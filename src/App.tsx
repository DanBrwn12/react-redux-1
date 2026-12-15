import ServiceForm from './components/ServiceForm';
import ServiceList from './components/ServiceList';

function App() {
  return (
    <main className="app">
      <h1>Управление услугами</h1>

      <ServiceForm />

      <ServiceList />
    </main>
  );
}

export default App;
