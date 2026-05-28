import React, { useState } from 'react';

export default function App() {
  // --- STATE MANAGEMENT ---
  const [name, setName] = useState('');
  const [charClass, setCharClass] = useState('Warrior');
  const [strength, setStrength] = useState(5);
  const [intelligence, setIntelligence] = useState(5);
  
  // Character list state for saving and loading
  const [characterList, setCharacterList] = useState([]);

  // --- SMART RULES ENGINE LOGIC ---
  const MAX_POINTS = 15;
  const pointsUsed = strength + intelligence;
  const pointsRemaining = MAX_POINTS - pointsUsed;

  // Validation Check (Pillar 4): Prevents bugs and layout breaking
  const isFormInvalid = name.trim() === '' || pointsRemaining !== 0 || strength < 0 || intelligence < 0;

  // Rule-based stat calculations (Pillar 2)
  const baseHealth = charClass === 'Warrior' ? strength * 12 : strength * 6;
  const baseMana = charClass === 'Mage' ? intelligence * 15 : intelligence * 5;
  const attackPower = charClass === 'Warrior' ? strength * 2 : Math.round(intelligence * 1.5);

  // --- HANDLERS ---
  const handleAddCharacter = (e) => {
    e.preventDefault();
    if (isFormInvalid) return;

    const newCharacter = {
      id: Date.now(),
      name,
      charClass,
      strength,
      intelligence,
      health: baseHealth,
      mana: baseMana,
      attackPower
    };

    setCharacterList([...characterList, newCharacter]);
    
    // Reset inputs for next character creation
    setName('');
    setStrength(5);
    setIntelligence(5);
  };

  const handleReset = () => {
    setName('');
    setCharClass('Warrior');
    setStrength(5);
    setIntelligence(5);
    setCharacterList([]);
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '1100px', margin: '0 auto', padding: '20px', color: '#333' }}>
      
      {/* Pillar 6: 3-Step Mini-Guide */}
      <header style={{ backgroundColor: '#2d3748', color: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h2 style={{ margin: '0 0 10px 0' }}>⚔️ RPG Character Creator</h2>
        <p style={{ margin: '0 0 10px 0', color: '#cbd5e0' }}><strong>How to Use This App:</strong></p>
        <ol style={{ margin: 0, paddingLeft: '20px', color: '#e2e8f0' }}>
          <li>Type a character name, select your Class, and spend exactly all 15 Attribute Points.</li>
          <li>Click "Create Character" to calculate stats and send them to the Party Roster.</li>
          <li>Save your party to your PC using the JSON Download button to resume later!</li>
        </ol>
      </header>

      {/* Main Dashboard Grid (Pillar 5: Split View) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        
        {/* LEFT COLUMN: Input Panel & Foolproof Form */}
        <div style={{ border: '2px solid #4a5568', padding: '20px', borderRadius: '8px', backgroundColor: '#f7fafc' }}>
          <h3 style={{ marginTop: '0', color: '#4a5568', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>📥 Character Attributes</h3>
          
          <form onSubmit={handleAddCharacter}>
            {/* Character Name */}
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Character Name:</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aragorn" 
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #cbd5e0' }} 
              />
            </div>

            {/* Class Selection */}
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Class:</label>
              <select 
                value={charClass} 
                onChange={(e) => setCharClass(e.target.value)}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
              >
                <option value="Warrior">⚔️ Warrior (High HP & Physical Damage)</option>
                <option value="Mage">🔮 Mage (High Mana & Magical Damage)</option>
              </select>
            </div>

            {/* Attribute Points Tracker */}
            <div style={{ backgroundColor: pointsRemaining === 0 ? '#c6f6d5' : '#fed7d7', padding: '10px', borderRadius: '4px', marginBottom: '15px', textAlign: 'center', fontWeight: 'bold', color: pointsRemaining === 0 ? '#22543d' : '#742a2a' }}>
              {pointsRemaining === 0 ? '✅ Stats Perfectly Balanced!' : `Available Stat Points: ${pointsRemaining} / ${MAX_POINTS}`}
            </div>

            {/* Strength Stat */}
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Strength: {strength}</label>
              <input 
                type="range" min="0" max="15" 
                value={strength}
                onChange={(e) => setStrength(parseInt(e.target.value) || 0)}
                style={{ width: '100%' }}
              />
            </div>

            {/* Intelligence Stat */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Intelligence: {intelligence}</label>
              <input 
                type="range" min="0" max="15" 
                value={intelligence}
                onChange={(e) => setIntelligence(parseInt(e.target.value) || 0)}
                style={{ width: '100%' }}
              />
            </div>

            {/* Submit Button (Pillar 4 Validation) */}
            <button 
              type="submit" 
              disabled={isFormInvalid}
              style={{ 
                width: '100%', 
                padding: '12px', 
                backgroundColor: isFormInvalid ? '#cbd5e0' : '#3182ce', 
                color: isFormInvalid ? '#718096' : 'white', 
                fontWeight: 'bold', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: isFormInvalid ? 'not-allowed' : 'pointer' 
              }}
            >
              {isFormInvalid ? '❌ Complete Sheet & Balance Stats' : '✅ Create Character'}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Output Panel (Live Preview & Party List) */}
        <div style={{ border: '2px solid #4a5568', padding: '20px', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#f7fafc' }}>
          <div>
            <h3 style={{ marginTop: '0', color: '#4a5568', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>📤 Live Stat Calculations</h3>
            
            {/* Live Card Preview */}
            <div style={{ backgroundColor: '#edf2f7', padding: '15px', borderRadius: '6px', marginBottom: '20px', borderLeft: '5px solid #3182ce' }}>
              <h4 style={{ marginTop: 0, marginBottom: '10px' }}>✨ Current Sheet Preview:</h4>
              <p style={{ margin: '5px 0' }}><strong>Name:</strong> {name || '???'}</p>
              <p style={{ margin: '5px 0' }}><strong>Calculated HP:</strong> {baseHealth} | <strong>Calculated Mana:</strong> {baseMana}</p>
              <p style={{ margin: '5px 0' }}><strong>Calculated Combat Rating:</strong> {attackPower} Power</p>
            </div>

            {/* Roster Output List */}
            <h4 style={{ marginBottom: '10px' }}>👥 Created Party Roster ({characterList.length})</h4>
            <div style={{ maxHeight: '200px', overflowY: 'auto', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '10px' }}>
              {characterList.length === 0 ? (
                <p style={{ color: '#a0aec0', margin: 0 }}>No heroes in the party yet.</p>
              ) : (
                characterList.map(char => (
                  <div key={char.id} style={{ padding: '8px', borderBottom: '1px solid #edf2f7', fontSize: '14px' }}>
                    <strong>{char.name}</strong> ({char.charClass}) — HP: {char.health} | Mana: {char.mana} | Power: {char.attackPower}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Action Buttons Footer (Pillar 3: Data Persistence) */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            
            {/* SAVE BUTTON */}
            <button 
              onClick={() => {
                if (characterList.length === 0) {
                  alert("Your party is empty! Create a character first.");
                  return;
                }
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(characterList, null, 2));
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href", dataStr);
                downloadAnchor.setAttribute("download", "rpg_party.json");
                document.body.appendChild(downloadAnchor);
                downloadAnchor.click();
                downloadAnchor.remove();
              }}
              style={{ flex: 1, backgroundColor: '#38a169', color: 'white', padding: '10px', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              💾 Save Party
            </button>
            
            {/* LOAD BUTTON */}
            <label style={{ flex: 1, backgroundColor: '#dd6b20', color: 'white', padding: '10px', borderRadius: '4px', fontWeight: 'bold', textAlign: 'center', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              📂 Load Party
              <input 
                type="file" 
                accept=".json" 
                style={{ display: 'none' }} 
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;

                  const reader = new FileReader();
                  reader.onload = (event) => {
                    try {
                      const parsedData = JSON.parse(event.target.result);
                      if (Array.isArray(parsedData)) {
                        setCharacterList(parsedData);
                      } else {
                        alert("Invalid file format. Please upload a valid party JSON array.");
                      }
                    } catch (error) {
                      alert("Error reading file. Make sure it's a valid JSON file.");
                    }
                  };
                  reader.readAsText(file);
                }}
              />
            </label>

            {/* RESET BUTTON */}
            <button 
              onClick={handleReset} 
              style={{ backgroundColor: '#e53e3e', color: 'white', padding: '10px 15px', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              🔄 Reset
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}