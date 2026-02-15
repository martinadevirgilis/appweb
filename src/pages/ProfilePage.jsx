import { useAuth0 } from "@auth0/auth0-react";
import { Mail, Calendar, Shield, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const ProfilePage = () => {
  const { user, isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-[#8b5cf6] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-300 text-lg font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    isAuthenticated && user ? (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
         
          <div className="bg-[#1f2937] rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
            
           
            <div className="h-32 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9]"></div>
            
           
            <div className="relative px-6 pb-8">
              
              <div className="flex justify-center -mt-16 mb-6">
                <img 
                  src={user.picture || `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Ccircle cx='64' cy='64' r='64' fill='%238b5cf6'/%3E%3Cpath d='M64 58c9.66 0 17.5-7.84 17.5-17.5S73.66 23 64 23s-17.5 7.84-17.5 17.5S54.34 58 64 58zm0 8.75c-11.67 0-35 5.85-35 17.5v4.38c0 2.41 1.96 4.37 4.38 4.37h61.25c2.41 0 4.37-1.96 4.37-4.38v-4.37c0-11.65-23.33-17.5-35-17.5z' fill='%23fff'/%3E%3C/svg%3E`} 
                  alt={user.name || 'User'} 
                  className="w-32 h-32 rounded-full border-4 border-[#1f2937] shadow-xl object-cover"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Ccircle cx='64' cy='64' r='64' fill='%238b5cf6'/%3E%3Cpath d='M64 58c9.66 0 17.5-7.84 17.5-17.5S73.66 23 64 23s-17.5 7.84-17.5 17.5S54.34 58 64 58zm0 8.75c-11.67 0-35 5.85-35 17.5v4.38c0 2.41 1.96 4.37 4.38 4.37h61.25c2.41 0 4.37-1.96 4.37-4.38v-4.37c0-11.65-23.33-17.5-35-17.5z' fill='%23fff'/%3E%3C/svg%3E`;
                  }}
                />
              </div>

              
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white mb-2">
                  {user.name}
                </h1>
                <p className="text-gray-400 text-lg">
                  {user.nickname && `@${user.nickname}`}
                </p>
              </div>

             
              <div className="space-y-4">
               
                <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-[#8b5cf6] transition-colors">
                  <div className="flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#8b5cf6]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-400 font-medium">Email</p>
                    <p className="text-white text-lg">{user.email}</p>
                  </div>
                  {user.email_verified && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>

               
                {user.updated_at && (
                  <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-[#8b5cf6] transition-colors">
                    <div className="flex-shrink-0">
                      <Calendar className="w-6 h-6 text-[#8b5cf6]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-400 font-medium">Last Updated</p>
                      <p className="text-white text-lg">
                        {new Date(user.updated_at).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                )}

               
                {user.sub && (
                  <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-[#8b5cf6] transition-colors">
                    <div className="flex-shrink-0">
                      <Shield className="w-6 h-6 text-[#8b5cf6]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-400 font-medium">Authentication Provider</p>
                      <p className="text-white text-lg capitalize">
                        {user.sub.split('|')[0].replace('-', ' ')}
                      </p>
                    </div>
                  </div>
                )}
              </div>

             
              {user.email_verified !== undefined && (
                <div className="mt-8 p-4 bg-gradient-to-r from-green-900/30 to-green-800/30 border border-green-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <p className="text-green-300 font-medium">
                      {user.email_verified ? 'Email Verified' : 'Email Not Verified'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    ) : null
  );
};

export default ProfilePage;