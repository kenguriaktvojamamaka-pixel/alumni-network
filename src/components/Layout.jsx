import Sidebar from './Sidebar'

function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64">
        <div className="p-8 lg:p-8 pt-20 lg:pt-8">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Layout