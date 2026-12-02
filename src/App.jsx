import { useEffect, useState } from 'react'
import './App.css'
import { plans, clients } from "./data.js"
import ClientItem from './ClientItem/ClientItem.jsx';
import SelectedCli from './SelectedCli/SelectedCli.jsx';

function App() {
  const [theme, setTheme] = useState("light"); // light or dark theme
  const [selectedClientID, setSelectedClientID] = useState(null); // what we have to show in aside
  const [searchQuery, setSearchQuery] = useState(""); // search bar
  const [clientsData, setClientData] = useState(clients); // change clients properties

  const selectedClient = clientsData.find(e => e.id === selectedClientID);
  const filteredClients = clientsData.filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.phone.includes(searchQuery));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const handleCheckIn = (clientID) => {
    setClientData(prev => prev.map(client => {
      if (client.id !== clientID || !client.membership || client.membership.visitsLeft === 0 || new Date(client.membership.endDate) < new Date()) {
        return client
      }
      const newVisitsLeft = client.membership.visitsLeft === null ? null : client.membership.visitsLeft - 1;

      return {
        ...client,
        membership: {
          ...client.membership,
          visitsLeft: newVisitsLeft,
        },
        visits: [...client.visits, new Date().toISOString().split("T")[0]]
      }
    }))
  }

  const handleSellMemberShip = (clientID, planID) => {
    const endDate = new Date();
    const selectedPlan = plans.find(e => e.id === planID);
    endDate.setDate(endDate.getDate() + selectedPlan.days)
    setClientData(prev => prev.map(client => {
      if (client.id !== clientID) return client;

      return {
        ...client,
        membership: {
          planId: selectedPlan.id,
          endDate: endDate.toISOString().split("T")[0],
          visitsLeft: selectedPlan.visits
        }
      }

    }))
  }

  return <>
    <header className="header">
      <div className="container header__container">
        
        <input type="text" onChange={(event) => setSearchQuery(event.target.value)} className="header__search-bar" placeholder="Найти клиента"/>
      
        <button className="set-theme-btn" onClick={() => {
          setTheme(theme === "light" ? "dark" : "light");
        }}>Set Theme</button>
      </div>
    </header>
    <main className="main">
      <div className="container main__container">
        <section className="clients-list">
          {
            filteredClients.length === 0 ? <span>Клиенты не найдены</span> : filteredClients.map(e => {
              return <ClientItem
                key={e.id}
                name={e.name}
                phone={e.phone}
                onSelect={() => setSelectedClientID(e.id)}
              />
            })
          }
        </section>
        <aside className="selected-client">
          {
            selectedClient == null 
              ? <h2>Choose someone</h2> 
              : <SelectedCli
                  client={selectedClient}
                  plans={plans}
                  onCheckIn={() => handleCheckIn(selectedClient.id)}
                  onSellMemberShip={handleSellMemberShip}
                  onBack={() => setSelectedClientID(null)}
                />
          }
        </aside>
      </div>
    </main>
  </>
}

export default App
