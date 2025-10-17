import React, { useState } from 'react';
import { Rocket, TrendingUp, TrendingDown, Wallet, ArrowRight, Flame, Trophy, Landmark, ExternalLink } from 'lucide-react';
import './App.css';

function App() {
  const [connected, setConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [selectedBet, setSelectedBet] = useState(null);
  const [betAmount, setBetAmount] = useState('');
  const [activeBets, setActiveBets] = useState([]);
  const [activeTab, setActiveTab] = useState('memecoins');

  // Memecoin betting options
  const memecoinBets = [
    {
      id: 1,
      name: 'BONK',
      question: 'Will BONK hit $0.00005 by end of week?',
      yesOdds: '2.5x',
      noOdds: '1.4x',
      pool: '1,234 SOL',
      expires: '3d 12h',
      currentPrice: 0.000034,
      change24h: '+12.5%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/solana/bonk'
    },
    {
      id: 2,
      name: 'WIF',
      question: 'Will WIF reach new ATH this month?',
      yesOdds: '3.2x',
      noOdds: '1.3x',
      pool: '892 SOL',
      expires: '2d 6h',
      currentPrice: 2.45,
      change24h: '+8.3%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/solana/wif'
    },
    {
      id: 3,
      name: 'PEPE',
      question: 'Will PEPE pump 50% in next 24h?',
      yesOdds: '4.5x',
      noOdds: '1.2x',
      pool: '2,156 SOL',
      expires: '23h',
      currentPrice: 0.00001234,
      change24h: '+45.2%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/ethereum/pepe'
    },
    {
      id: 4,
      name: 'MYRO',
      question: 'Will MYRO outperform BONK this week?',
      yesOdds: '2.8x',
      noOdds: '1.5x',
      pool: '567 SOL',
      expires: '5d 2h',
      currentPrice: 0.145,
      change24h: '-3.2%',
      trending: 'down',
      dexScreenerUrl: 'https://dexscreener.com/solana/myro'
    },
    {
      id: 5,
      name: 'DOGE',
      question: 'Will DOGE reach $0.50 by end of month?',
      yesOdds: '5.0x',
      noOdds: '1.1x',
      pool: '3,421 SOL',
      expires: '12d 8h',
      currentPrice: 0.182,
      change24h: '+5.7%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/ethereum/doge'
    },
    {
      id: 6,
      name: 'SHIB',
      question: 'Will SHIB burn 1 trillion tokens this quarter?',
      yesOdds: '3.5x',
      noOdds: '1.3x',
      pool: '1,789 SOL',
      expires: '45d 3h',
      currentPrice: 0.00002567,
      change24h: '+2.1%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/ethereum/shib'
    },
    {
      id: 7,
      name: 'FLOKI',
      question: 'Will FLOKI gain more holders than SHIB this week?',
      yesOdds: '4.2x',
      noOdds: '1.2x',
      pool: '654 SOL',
      expires: '4d 16h',
      currentPrice: 0.000234,
      change24h: '+18.9%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/ethereum/floki'
    },
    {
      id: 8,
      name: 'SAMO',
      question: 'Will SAMO 10x before end of year?',
      yesOdds: '8.0x',
      noOdds: '1.05x',
      pool: '421 SOL',
      expires: '72d 0h',
      currentPrice: 0.0156,
      change24h: '-1.4%',
      trending: 'down',
      dexScreenerUrl: 'https://dexscreener.com/solana/samo'
    },
    {
      id: 9,
      name: 'POPCAT',
      question: 'Will POPCAT reach $5 this month?',
      yesOdds: '3.8x',
      noOdds: '1.25x',
      pool: '978 SOL',
      expires: '15d 10h',
      currentPrice: 1.87,
      change24h: '+23.4%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/solana/popcat'
    },
    {
      id: 10,
      name: 'BRETT',
      question: 'Will BRETT outperform PEPE in 7 days?',
      yesOdds: '2.9x',
      noOdds: '1.4x',
      pool: '1,123 SOL',
      expires: '6d 22h',
      currentPrice: 0.134,
      change24h: '+11.2%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/base/brett'
    },
    {
      id: 11,
      name: 'MEW',
      question: 'Will MEW be listed on Binance this quarter?',
      yesOdds: '6.5x',
      noOdds: '1.08x',
      pool: '567 SOL',
      expires: '68d 12h',
      currentPrice: 0.00567,
      change24h: '+6.8%',
      trending: 'up',
      dexScreenerUrl: 'https://dexscreener.com/solana/mew'
    },
    {
      id: 12,
      name: 'MOODENG',
      question: 'Will MOODENG reach 100k holders by end of week?',
      yesOdds: '3.1x',
      noOdds: '1.35x',
      pool: '834 SOL',
      expires: '5d 4h',
      currentPrice: 0.089,
      change24h: '-5.3%',
      trending: 'down',
      dexScreenerUrl: 'https://dexscreener.com/solana/moodeng'
    }
  ];

  // Political betting options
  const politicalBets = [
    {
      id: 101,
      name: 'US 2028',
      question: 'Will a Democrat win the 2028 US Presidential Election?',
      yesOdds: '1.9x',
      noOdds: '1.9x',
      pool: '4,567 SOL',
      expires: '1200d 0h'
    },
    {
      id: 102,
      name: 'FED RATE',
      question: 'Will the Fed cut rates by 0.5% or more in next meeting?',
      yesOdds: '2.2x',
      noOdds: '1.7x',
      pool: '2,890 SOL',
      expires: '42d 6h'
    },
    {
      id: 103,
      name: 'CRYPTO REG',
      question: 'Will the US approve a Bitcoin Strategic Reserve this year?',
      yesOdds: '3.5x',
      noOdds: '1.3x',
      pool: '1,456 SOL',
      expires: '74d 0h'
    },
    {
      id: 104,
      name: 'UK ELECTION',
      question: 'Will Labour Party win the next UK General Election?',
      yesOdds: '1.6x',
      noOdds: '2.3x',
      pool: '987 SOL',
      expires: '890d 0h'
    },
    {
      id: 105,
      name: 'ETF APPROVAL',
      question: 'Will Ethereum ETF outperform Bitcoin ETF in Q1 2026?',
      yesOdds: '2.7x',
      noOdds: '1.5x',
      pool: '1,234 SOL',
      expires: '98d 12h'
    },
    {
      id: 106,
      name: 'TRUMP POLICY',
      question: 'Will Trump fulfill his promise to fire SEC Chair by end of term?',
      yesOdds: '2.4x',
      noOdds: '1.6x',
      pool: '2,345 SOL',
      expires: '456d 0h'
    },
    {
      id: 107,
      name: 'CHINA TAIWAN',
      question: 'Will there be a military conflict over Taiwan in 2026?',
      yesOdds: '7.5x',
      noOdds: '1.06x',
      pool: '876 SOL',
      expires: '365d 0h'
    },
    {
      id: 108,
      name: 'EU POLICY',
      question: 'Will the EU implement CBDCs by end of 2026?',
      yesOdds: '4.0x',
      noOdds: '1.25x',
      pool: '654 SOL',
      expires: '432d 0h'
    }
  ];

  const bettingOptions = activeTab === 'memecoins' ? memecoinBets : politicalBets;

  const connectWallet = () => {
    setConnected(true);
    setWalletAddress('7xKX...9mPq');
  };

  const handleBetClick = (option, prediction) => {
    console.log('Bet clicked!', option.name, prediction);
    setSelectedBet({ option, prediction });
  };

  const placeBet = () => {
    if (!betAmount || parseFloat(betAmount) <= 0) {
      alert('Please enter a valid bet amount');
      return;
    }

    const newBet = {
      id: Date.now(),
      option: selectedBet.option.name,
      question: selectedBet.option.question,
      prediction: selectedBet.prediction,
      amount: betAmount,
      odds: selectedBet.prediction === 'yes' ? selectedBet.option.yesOdds : selectedBet.option.noOdds,
      timestamp: new Date().toLocaleString(),
      category: activeTab
    };

    setActiveBets([...activeBets, newBet]);
    setBetAmount('');
    setSelectedBet(null);
    alert(`Bet placed! ${betAmount} SOL on ${selectedBet.prediction.toUpperCase()}`);
  };

  const closeModal = () => {
    setSelectedBet(null);
    setBetAmount('');
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo-container">
            <div className="logo-icon">
              <img src="/logo.png" alt="ODDSY Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
            </div>
            <div className="logo-text">
              <h1>ODDSY</h1>
              <p>Solana Prediction Markets</p>
            </div>
          </div>

          <a 
            href="https://x.com/OddsyBets" 
            target="_blank" 
            rel="noopener noreferrer"
            className="twitter-link"
          >
            TWITTER
          </a>

          {!connected ? (
            <button onClick={connectWallet} className="connect-btn">
              <Wallet size={20} />
              Connect Wallet
            </button>
          ) : (
            <div className="wallet-info">
              <div className="wallet-dot" />
              <span className="wallet-address">{walletAddress}</span>
            </div>
          )}
        </div>
      </header>

      <div className="main-content">
        {/* Hero Section */}
        <div className="hero">
          <h2>Bet on the Next Moon Shot</h2>
          <p>
            Place bets on memecoins and political events with SOL. Decentralized prediction markets.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <Trophy size={20} color="#10b981" />
              <span>Total Pool</span>
            </div>
            <p className="stat-value">8,492 SOL</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <Rocket size={20} color="#10b981" />
              <span>Active Markets</span>
            </div>
            <p className="stat-value">2,847</p>
          </div>
          <div className="stat-card">
            <div className="stat-header">
              <Flame size={20} color="#10b981" />
              <span>24h Volume</span>
            </div>
            <p className="stat-value">1,654 SOL</p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="tabs">
          <button
            onClick={() => setActiveTab('memecoins')}
            className={`tab-btn ${activeTab === 'memecoins' ? 'active' : ''}`}
          >
            <Rocket size={20} />
            Memecoins
            <span className="tab-badge">{memecoinBets.length}</span>
          </button>
          <button
            onClick={() => setActiveTab('politics')}
            className={`tab-btn ${activeTab === 'politics' ? 'active' : ''}`}
          >
            <Landmark size={20} />
            Politics
            <span className="tab-badge">{politicalBets.length}</span>
          </button>
        </div>

        {/* Bets of the Day */}
        <div>
          <div className="section-title">
            <Trophy size={24} color="#10b981" />
            <h3>Bets of the Day</h3>
            <div className="title-line" />
          </div>

          <div className="featured-grid">
            {/* Featured Bet 1 - PEPE */}
            <div className="featured-card">
              <div className="featured-badge">HOT</div>
              <div className="featured-header">
                <div className="token-icon">PEPE</div>
                <div style={{ flex: 1 }}>
                  <h4>PEPE</h4>
                  <div className="token-price">
                    $0.00001234 <span style={{ color: '#10b981' }}>+45.2%</span>
                  </div>
                </div>
              </div>
              
              <a
                href="https://dexscreener.com/ethereum/pepe"
                target="_blank"
                rel="noopener noreferrer"
                className="chart-btn"
              >
                View Chart
                <ExternalLink size={12} />
              </a>

              <p className="featured-question">Will PEPE pump 50% in next 24h?</p>
              <div className="bet-buttons">
                <button
                  onClick={() => handleBetClick(memecoinBets[2], 'yes')}
                  className="bet-btn bet-btn-yes"
                >
                  <span className="bet-label">YES</span>
                  <div className="bet-odds">4.5x</div>
                </button>
                <button
                  onClick={() => handleBetClick(memecoinBets[2], 'no')}
                  className="bet-btn bet-btn-no"
                >
                  <span className="bet-label">NO</span>
                  <div className="bet-odds">1.2x</div>
                </button>
              </div>
            </div>

            {/* Featured Bet 2 - FED RATE */}
            <div className="featured-card">
              <div className="featured-badge">TRENDING</div>
              <div className="featured-header">
                <div className="token-icon">FED</div>
                <div>
                  <h4>FED RATE</h4>
                  <div className="token-price">Pool: 2,890 SOL</div>
                </div>
              </div>
              <p className="featured-question">Will the Fed cut rates by 0.5% or more in next meeting?</p>
              <div className="bet-buttons">
                <button
                  onClick={() => handleBetClick(politicalBets[1], 'yes')}
                  className="bet-btn bet-btn-yes"
                >
                  <span className="bet-label">YES</span>
                  <div className="bet-odds">2.2x</div>
                </button>
                <button
                  onClick={() => handleBetClick(politicalBets[1], 'no')}
                  className="bet-btn bet-btn-no"
                >
                  <span className="bet-label">NO</span>
                  <div className="bet-odds">1.7x</div>
                </button>
              </div>
            </div>

            {/* Featured Bet 3 - DOGE */}
            <div className="featured-card">
              <div className="featured-badge">NEW</div>
              <div className="featured-header">
                <div className="token-icon">DOGE</div>
                <div style={{ flex: 1 }}>
                  <h4>DOGE</h4>
                  <div className="token-price">
                    $0.182 <span style={{ color: '#10b981' }}>+5.7%</span>
                  </div>
                </div>
              </div>

              <a
                href="https://dexscreener.com/ethereum/doge"
                target="_blank"
                rel="noopener noreferrer"
                className="chart-btn"
              >
                View Chart
                <ExternalLink size={12} />
              </a>

              <p className="featured-question">Will DOGE reach $0.50 by end of month?</p>
              <div className="bet-buttons">
                <button
                  onClick={() => handleBetClick(memecoinBets[4], 'yes')}
                  className="bet-btn bet-btn-yes"
                >
                  <span className="bet-label">YES</span>
                  <div className="bet-odds">5.0x</div>
                </button>
                <button
                  onClick={() => handleBetClick(memecoinBets[4], 'no')}
                  className="bet-btn bet-btn-no"
                >
                  <span className="bet-label">NO</span>
                  <div className="bet-odds">1.1x</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All Betting Options */}
        <div className="betting-grid">
          {bettingOptions.map((option) => (
            <div key={option.id} className="bet-card">
              <div className="bet-card-header">
                <div className="bet-card-info">
                  <div className="token-icon">{option.name}</div>
                  <div className="bet-card-text">
                    <h3>{option.name}</h3>
                    <p>Pool: {option.pool}</p>
                  </div>
                </div>
                <span className="expires-badge">{option.expires}</span>
              </div>

              {/* Price info and chart button for memecoins only */}
              {activeTab === 'memecoins' && option.currentPrice && (
                <div className="price-section">
                  <div className="price-row">
                    <div>
                      <p className="current-price">${option.currentPrice}</p>
                      <p className={`price-change ${option.trending === 'up' ? 'positive' : 'negative'}`}>
                        {option.change24h}
                      </p>
                    </div>
                    <a
                      href={option.dexScreenerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chart-btn"
                      style={{ width: 'auto', marginBottom: 0 }}
                    >
                      View Chart
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              )}

              <p className="bet-question">{option.question}</p>

              <div className="bet-buttons">
                <button
                  onClick={() => handleBetClick(option, 'yes')}
                  className="bet-btn bet-btn-yes"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px' }}
                >
                  <span>YES</span>
                  <TrendingUp size={16} />
                  <span className="bet-odds">{option.yesOdds}</span>
                </button>

                <button
                  onClick={() => handleBetClick(option, 'no')}
                  className="bet-btn bet-btn-no"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px' }}
                >
                  <span>NO</span>
                  <TrendingDown size={16} />
                  <span className="bet-odds">{option.noOdds}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Active Bets */}
        {activeBets.length > 0 && (
          <div className="active-bets">
            <div className="active-bets-title">
              <Trophy size={24} color="#10b981" />
              Your Active Bets
            </div>
            {activeBets.map((bet) => (
              <div key={bet.id} className="active-bet-item">
                <div className="active-bet-info">
                  <div>
                    <span className="bet-category">{bet.category}</span>
                    <span className="bet-token">{bet.option}</span>
                  </div>
                  <p className="bet-details">{bet.question}</p>
                  <p className="bet-timestamp">{bet.timestamp}</p>
                </div>
                <div className="active-bet-amount">
                  <p className="amount-value">{bet.amount} SOL</p>
                  <p className={`bet-prediction ${bet.prediction}`}>
                    {bet.prediction.toUpperCase()} @ {bet.odds}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bet Modal */}
      {selectedBet && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Place Your Bet</h3>
            <p className="modal-description">{selectedBet.option.question}</p>

            <div className="modal-bet-info">
              <p className="modal-label">Betting on:</p>
              <p className="modal-bet-value">
                <span style={{ color: selectedBet.prediction === 'yes' ? '#10b981' : '#ef4444' }}>
                  {selectedBet.prediction.toUpperCase()}
                </span>
                {' @ '}
                <span style={{ color: '#10b981' }}>
                  {selectedBet.prediction === 'yes' ? selectedBet.option.yesOdds : selectedBet.option.noOdds}
                </span>
              </p>
            </div>

            <div className="input-group">
              <label>Amount (SOL)</label>
              <input
                type="number"
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
              />
              {betAmount && (
                <p className="potential-win">
                  Potential win: <span>
                    {(parseFloat(betAmount) * parseFloat(selectedBet.prediction === 'yes' ? selectedBet.option.yesOdds : selectedBet.option.noOdds)).toFixed(2)} SOL
                  </span>
                </p>
              )}
            </div>

            <div className="modal-buttons">
              <button
                onClick={closeModal}
                className="modal-btn modal-btn-cancel"
              >
                Cancel
              </button>
              <button
                onClick={placeBet}
                disabled={!connected}
                className="modal-btn modal-btn-confirm"
              >
                Confirm Bet
                <ArrowRight size={16} />
              </button>
            </div>

            {!connected && (
              <p className="wallet-warning">
                Connect your wallet to place bets
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;