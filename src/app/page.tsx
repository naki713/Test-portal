import ModelViewer from '../components/ModelViewer';
import MenuCard from '../components/MenuCard';

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-6">
        {/* ヘッダー */}
        <header className=" shadow-lg mb-8 rounded-lg">
          <div className="px-6 py-6">
            {/* サイトロゴ */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-3">
                <div>
                  <h1 className="text-3xl font-bold text-black" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                    Test Portal
                  </h1>
                  <p className="text-black text-base font-semibold">
                    こども向けポータルサイト
                  </p>
                </div>
              </div>
              
              {/* 検索ボックスと言語切り替え */}
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <div className="flex items-center bg-white rounded-lg p-2 shadow-sm w-full sm:w-auto">
                  <input 
                    type="text" 
                    placeholder="なにをさがす？" 
                    className="px-3 py-2 border-none outline-none text-gray-700 w-full sm:w-48 text-base font-semibold"
                  />
                  <button className="p-2 text-gray-500 hover:text-blue-600">
                    🔍
                  </button>
                </div>
                
                {/* 言語/テーマ切り替え */}
                <div className="flex bg-white rounded-lg p-1 shadow-sm">
                  <button className="px-3 py-1 text-sm font-bold bg-blue-100 text-blue-700 rounded">
                    ひらがな
                  </button>
                  <button className="px-3 py-1 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded">
                    カタカナ
                  </button>
                </div>
              </div>
            </div>

            {/* グローバルナビゲーション */}
            <nav className="flex flex-wrap justify-center gap-2">
              <a href="#" className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 lg:px-6 py-3 rounded-full text-base font-bold transition-all duration-200 flex items-center space-x-2">
                <span className="text-lg">🏠</span>
                <span className="hidden sm:inline text-black">ホーム</span>
              </a>
              
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white px-4 lg:px-6 py-3 rounded-full text-base font-bold transition-all duration-200 flex items-center space-x-2">
                <span className="text-lg">📚</span> 
                <span className="hidden sm:inline text-black">まなぶ</span>
              </a>
              
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white px-4 lg:px-6 py-3 rounded-full text-base font-bold transition-all duration-200 flex items-center space-x-2">
                <span className="text-lg">🎮</span>
                <span className="hidden sm:inline text-black">あそぶ</span>
              </a>
              
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white px-4 lg:px-6 py-3 rounded-full text-base font-bold transition-all duration-200 flex items-center space-x-2">
                <span className="text-lg">🔍</span>
                <span className="hidden sm:inline text-black">しらべる</span>
              </a>
              
              <a href="#" className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white px-4 lg:px-6 py-3 rounded-full text-base font-bold transition-all duration-200 flex items-center space-x-2">
                <span className="text-lg">👨‍👩‍👧‍👦</span>
                <span className="hidden lg:inline text-black">かぞくのかたへ</span>
                <span className="lg:hidden text-black">かぞく</span>
              </a>
              
              <a href="/tutorial" className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white px-4 lg:px-6 py-3 rounded-full text-base font-bold transition-all duration-200 flex items-center space-x-2">
                <span className="text-lg">🚀</span>
                <span className="hidden sm:inline text-black">チュートリアル</span>
              </a>
            </nav>
          </div>
        </header>

        {/* 3DCG メニューセクション */}
        <section className="mb-16">
          <div className="bg-linear-to-br from-green-50 to-blue-50 rounded-lg p-8">
            <h2 className="text-4xl font-black text-gray-800 mb-8 text-center">
              🎨 あそびの世界へようこそ
            </h2>
            
            {/* メニューカードのレイアウト - 右側に1つ、左側に2x2グリッド */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
              
              {/* 左側: 2x2グリッド（4つのメニュー） */}
              <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                {/* 左上: まなびの部屋 */}
                <div className="group bg-white hover:bg-emerald-600 rounded-t-lg shadow-lg p-4 hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-110 hover:z-10 relative">
                  <div className="flex items-center mb-3">                    <h3 className="text-xl font-black text-gray-800 group-hover:text-white transition-colors duration-300">
                      📚 まなびの部屋
                    </h3>
                  </div>
                  <div className="h-48 bg-linear-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                    <ModelViewer
                      src="https://modelviewer.dev/shared-assets/models/NeilArmstrong.glb"
                      alt="学習用3Dモデル"
                      loading="lazy"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </div>
                  {/* ホバー時に表示される詳細テキスト */}
                  <div className="absolute -bottom-16 left-0 right-0 bg-emerald-600 text-white p-3 rounded-b-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                    <p className="text-base font-bold">
                      算数、国語、理科、社会を楽しく学ぼう。3Dモデルを使って、楽しく学習できるコンテンツが盛りだくさん！
                    </p>
                  </div>
                </div>

                {/* 右上: しらべる図鑑 */}
                <div className="group bg-white hover:bg-orange-500 rounded-t-lg shadow-lg p-4 hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-110 hover:z-10 relative">
                  <div className="flex items-center mb-3">                    <h3 className="text-xl font-black text-gray-800 group-hover:text-white transition-colors duration-300">
                      🔍 しらべる図鑑
                    </h3>
                  </div>
                  <div className="h-48 bg-linear-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
                    <ModelViewer
                      src="https://modelviewer.dev/shared-assets/models/Horse.glb"
                      alt="図鑑用3Dモデル"
                      loading="lazy"
                      scale={2}
                      style={{ width: '100%', height: '100%' }}
                    />
                  </div>
                  {/* ホバー時に表示される詳細テキスト */}
                  <div className="absolute -bottom-16 left-0 right-0 bg-orange-500 text-white p-3 rounded-b-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                    <p className="text-base font-bold">
                      動物、植物、昆虫について調べてみよう！3Dでじっくり観察できる図鑑で、生き物の秘密を発見しよう！
                    </p>
                  </div>
                </div>

                {/* 左下: お絵描き */}
                <div className="group bg-white hover:bg-purple-600 rounded-t-lg shadow-lg p-4 hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-110 hover:z-10 relative">
                  <div className="flex items-center mb-3">                    <h3 className="text-xl font-black text-gray-800 group-hover:text-white transition-colors duration-300">🎨</h3>
                  </div>
                  <div className="h-48 bg-linear-to-br from-pink-100 to-yellow-100 rounded-lg flex items-center justify-center">
                    <div className="text-4xl">🎨</div>
                  </div>
                  {/* ホバー時に表示される詳細テキスト */}
                  <div className="absolute -bottom-16 left-0 right-0 bg-purple-600 text-white p-3 rounded-b-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                    <p className="text-base font-bold">
                      自由にお絵描きして、創造力を育もう！デジタルペイントで楽しくアート体験ができるよ！
                    </p>
                  </div>
                </div>

                {/* 右下: パズル */}
                <div className="group bg-white hover:bg-red-500 rounded-t-lg shadow-lg p-4 hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-110 hover:z-10 relative">
                  <div className="flex items-center mb-3">                    <h3 className="text-xl font-black text-gray-800 group-hover:text-white transition-colors duration-300">🧩</h3>
                  </div>
                  <div className="h-48 bg-linear-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center">
                    <div className="text-4xl">🧩</div>
                  </div>
                  {/* ホバー時に表示される詳細テキスト */}  
                  <div className="absolute -bottom-16 left-0 right-0 bg-red-500 text-white p-3 rounded-b-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                    <p className="text-base font-bold">
                      楽しいパズルで思考力を鍛えよう！ジグソーパズルや知育パズルで、じっくり考える力を身につけよう！
                    </p>
                  </div>
                </div>
              </div>

              {/* 右側: 大きなメニュー（ゲームランド） */}
              <div className="lg:col-span-1">
                <div className="group bg-white hover:bg-teal-600 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col hover:scale-110 hover:z-10 relative">
                  <div className="flex items-center mb-4">                    <h3 className="text-2xl font-black text-gray-800 group-hover:text-white transition-colors duration-300">
                      🎮 ゲームランド
                    </h3>
                  </div>
                  <div className="flex-1 bg-linear-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                    <ModelViewer
                      src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
                      alt="ゲーム用3Dモデル"
                      autoRotate={true}
                      cameraControls={true}
                      loading="eager"
                      style={{ width: '100%', height: '100%' }}
                    />
                  </div>
                  {/* ホバー時に表示される詳細テキスト */}
                  <div className="absolute -bottom-20 left-0 right-0 bg-teal-600 text-white p-4 rounded-b-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                    <p className="text-lg font-bold">
                      楽しいゲームで遊んで学ぼう！パズル、アクション、クイズなど色々なゲームが盛りだくさん。3Dモデルと一緒に冒険しよう！
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* フッター */}
        <footer className="bg-white rounded-lg shadow-sm p-6 mt-16">
          <div className="text-center">
            <p className="text-base font-bold text-gray-600 mb-2">
              Test Portalとともに子どもたちの学びを長年応援している
            </p>
            <p className="text-base font-black text-gray-800 mb-4">
              「知る」「調べる」「遊ぶ」「体験する」「参加する」ことができるたくさんのコンテンツをお届けします
            </p>
            <div className="flex justify-center space-x-6 text-sm font-semibold text-gray-500">
              <a href="#" className="hover:text-blue-600 hover:underline">このサイトについて</a>
              <a href="#" className="hover:text-blue-600 hover:underline">利用規約</a>
              <a href="#" className="hover:text-blue-600 hover:underline">個人情報について</a>  
              <a href="#" className="hover:text-blue-600 hover:underline">お問い合わせ</a>
            </div>
            <p className="text-sm font-bold text-gray-400 mt-4">© Test Portal</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

