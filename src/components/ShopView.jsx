import React from 'react'
import { Sparkles, ShoppingBag, Check } from 'lucide-react'
import { SHOP_ITEMS } from '../data/achievements'

export default function ShopView({ gems = 0, hearts = 5, activeOutfit = 'default', onBuyItem, soundEngine }) {
  return (
    <div className="shop-wrapper">
      <div className="shop-header">
        <ShoppingBag size={40} color="#ffc800" />
        <div>
          <h2>FinQuest Gem Shop 🛒</h2>
          <p>Spend your hard-earned gems on streak protection, hearts, and mascot outfits!</p>
        </div>
        <div className="gems-balance-pill">
          <Sparkles size={20} color="#ffc800" fill="#ffc800" />
          <span>{gems} Gems</span>
        </div>
      </div>

      <div className="shop-grid">
        {SHOP_ITEMS.map((item) => {
          const canAfford = gems >= item.price
          const isEquipped = activeOutfit === item.id

          return (
            <div key={item.id} className="shop-card">
              <div className="shop-icon-box">{item.icon}</div>
              <div className="shop-info">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
              <div className="shop-action">
                {isEquipped ? (
                  <span className="equipped-badge"><Check size={16} /> Equipped</span>
                ) : (
                  <button
                    className="duo-btn duo-btn-primary buy-btn"
                    disabled={!canAfford}
                    onClick={() => {
                      if (canAfford) {
                        soundEngine.playGem()
                        onBuyItem(item)
                      }
                    }}
                  >
                    <Sparkles size={16} fill="#fff" /> {item.price} Gems
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
