import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../../lib/firebase';
import { Loader2, LogOut, Calendar, Users, MapPin, Clock } from 'lucide-react';

interface Inquiry {
  id: string;
  name: string;
  date: string;
  guests: string;
  location: string;
  status: string;
  createdAt: any;
}

export function AdminDashboard() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (!user) {
        navigate('/admin');
      }
    });
    return () => unsubscribeAuth();
  }, [navigate]);

  useEffect(() => {
    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Inquiry[];
      setInquiries(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/admin');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-surface-container-lowest border-b border-primary/20 p-6 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="font-headline-md text-primary tracking-widest uppercase">STK Admin</h1>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label-md"
          >
            <LogOut size={20} />
            LOGOUT
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 py-12">
        <div className="mb-12">
          <h2 className="font-headline-lg text-primary italic mb-4">Inquiries & Bookings</h2>
          <div className="h-px bg-primary-container/30 w-full"></div>
        </div>

        {inquiries.length === 0 ? (
          <div className="text-center py-24 bg-surface-container-lowest border border-primary/10">
            <p className="text-on-surface-variant font-body-lg">No inquiries found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inquiries.map((inquiry) => (
              <div key={inquiry.id} className="bg-surface-container-lowest border border-primary/20 p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/20 group-hover:bg-primary transition-colors"></div>
                
                <h3 className="font-headline-sm text-primary mb-6 pr-8">{inquiry.name}</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="text-primary mt-1" size={18} />
                    <div>
                      <div className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Event Date</div>
                      <div className="font-body-md text-on-surface">{inquiry.date || 'Not specified'}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Users className="text-primary mt-1" size={18} />
                    <div>
                      <div className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Guests</div>
                      <div className="font-body-md text-on-surface">{inquiry.guests || 'Not specified'}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <MapPin className="text-primary mt-1" size={18} />
                    <div>
                      <div className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Location</div>
                      <div className="font-body-md text-on-surface">{inquiry.location || 'Not specified'}</div>
                    </div>
                  </div>

                  {inquiry.createdAt && (
                    <div className="flex items-start gap-3 border-t border-primary/10 pt-4 mt-4">
                      <Clock className="text-primary mt-1" size={18} />
                      <div>
                        <div className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Submitted</div>
                        <div className="font-body-md text-on-surface">
                          {new Date(inquiry.createdAt.toDate()).toLocaleDateString()} at {new Date(inquiry.createdAt.toDate()).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
