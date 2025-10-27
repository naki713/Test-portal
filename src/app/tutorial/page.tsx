'use client';

import { useState, useEffect } from 'react';

export default function TutorialPage() {
  // Stateの例
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  // Effectの例
  useEffect(() => {
    document.title = `カウント: ${count}`;
  }, [count]);

  // イベントハンドラーの例
  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handleAddItem = () => {
    if (name.trim()) {
      setItems([...items, name]);
      setName('');
    }
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleToggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-pink-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-gray-800 mb-8 text-center">
          🚀 React ハンズオンチュートリアル
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* State の例 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              📊 State の例
            </h2>
            
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-6xl font-bold text-blue-600 mb-4">{count}</p>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={handleDecrement}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-bold transition-colors"
                  >
                    -1
                  </button>
                  <button
                    onClick={handleIncrement}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold transition-colors"
                  >
                    +1
                  </button>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">
                  現在の値: <span className="font-bold">{count}</span>
                </p>
                <p className="text-sm text-gray-600">
                  2倍の値: <span className="font-bold">{count * 2}</span>
                </p>
              </div>
            </div>
          </div>

          {/* フォームの例 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              📝 フォームの例
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  名前を入力:
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ここに入力してください"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <button
                onClick={handleAddItem}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-bold transition-colors"
              >
                リストに追加
              </button>
            </div>
          </div>

          {/* リストの例 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              📋 リストの例
            </h2>
            
            <div className="space-y-2">
              {items.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  まだアイテムがありません
                </p>
              ) : (
                items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-100 p-3 rounded-lg"
                  >
                    <span className="font-medium">{item}</span>
                    <button
                      onClick={() => handleRemoveItem(index)}
                      className="text-red-500 hover:text-red-700 font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 条件付きレンダリングの例 */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              👁️ 条件付きレンダリング
            </h2>
            
            <div className="space-y-4">
              <button
                onClick={handleToggleVisibility}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 rounded-lg font-bold transition-colors"
              >
                {isVisible ? '非表示にする' : '表示する'}
              </button>
              
              {isVisible && (
                <div className="bg-yellow-100 p-4 rounded-lg">
                  <p className="text-center font-bold text-yellow-800">
                    🎉 この要素は表示されています！
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* カスタムコンポーネントの例 */}
          <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              🧩 カスタムコンポーネントの例
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card 
                title="カード 1" 
                description="これは最初のカードです" 
                color="blue" 
              />
              <Card 
                title="カード 2" 
                description="これは2番目のカードです" 
                color="green" 
              />
              <Card 
                title="カード 3" 
                description="これは3番目のカードです" 
                color="purple" 
              />
            </div>
          </div>
        </div>

        {/* チュートリアル用のメモエリア */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            📝 チュートリアルメモ
          </h2>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700">
              このページは自由に編集してReactの学習に使ってください！
            </p>
            <ul className="mt-2 text-sm text-gray-600 space-y-1">
              <li>• useState で状態管理を試してみよう</li>
              <li>• useEffect で副作用を学ぼう</li>
              <li>• イベントハンドラーを実装してみよう</li>
              <li>• カスタムコンポーネントを作ってみよう</li>
              <li>• 条件付きレンダリングを試してみよう</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// カスタムコンポーネントの例
interface CardProps {
  title: string;
  description: string;
  color: 'blue' | 'green' | 'purple';
}

function Card({ title, description, color }: CardProps) {
  const colorClasses = {
    blue: 'bg-blue-100 border-blue-300 text-blue-800',
    green: 'bg-green-100 border-green-300 text-green-800',
    purple: 'bg-purple-100 border-purple-300 text-purple-800',
  };

  return (
    <div className={`p-4 rounded-lg border-2 ${colorClasses[color]}`}>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-sm">{description}</p>
    </div>
  );
}
