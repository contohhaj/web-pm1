import React, { useState } from 'react';
import { auth, googleProvider } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, sendEmailVerification, sendPasswordResetEmail } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    // 1. Jimat Mata (Udah gua tambahin)
    const [showPassword, setShowPassword] = useState(false); 
    const [isRegister, setIsRegister] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleAuth = async (e) => {
        e.preventDefault();
        setError("");
        try {
            if (isRegister) {
                const res = await createUserWithEmailAndPassword(auth, email, password);
                await sendEmailVerification(res.user);
                alert("Cek email lu buat verifikasi!");
            } else {
                const res = await signInWithEmailAndPassword(auth, email, password);
                if (!res.user.emailVerified) throw new Error("Verifikasi email dulu bosku!");
                navigate("/");
            }
        } catch (err) { setError(err.message); }
    };

    const handleGoogle = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            navigate("/");
        } catch (err) { setError(err.message); }
    };

    // 2. Mesin Lupa Password (Udah gua rakitin)
    const handleLupaPassword = async () => {
        if (!email) {
            alert("Isi dulu kolom Email-nya bosku, baru klik Lupa Password!");
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            alert("Surat cinta buat reset password udah dikirim ke email lu! Cek Inbox atau Spam ya!");
        } catch (error) {
            alert("Gagal ngirim email: " + error.message);
        }
    };

    return (
        <div className="login-page" style={{background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <div className="login-card" style={{background: 'rgba(255,255,255,0.1)', padding: '30px', borderRadius: '20px', width: '90%', maxWidth: '400px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)'}}>
                <h2 style={{textAlign: 'center', color: '#ffd700'}}>{isRegister ? "Daftar Akun" : "Login PM 1"}</h2>
                
                {error && <p style={{color: '#ff4757', textAlign: 'center', fontSize: '13px'}}>{error}</p>}

                <form onSubmit={handleAuth} style={{display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px'}}>
                    <input type="email" placeholder="Email Gmail Lu" required value={email} onChange={(e) => setEmail(e.target.value)} style={{padding: '12px', borderRadius: '10px', border: 'none'}} />
                    
                    {/* Kotak Password plus Ikon Mata */}
                    <div style={{ position: 'relative', width: '100%' }}>
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="Password" 
                            required 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            style={{ width: '100%', padding: '12px', paddingRight: '40px', borderRadius: '10px', border: 'none', boxSizing: 'border-box' }} 
                        />
                        <i 
                            className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"} 
                            onClick={() => setShowPassword(!showPassword)}
                            style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#888' }}
                        ></i>
                    </div>

                    {/* 4. Tombol Lupa Password (Cuma nongol pas lagi mode Login) */}
                    {!isRegister && (
                        <div style={{ textAlign: 'right', marginTop: '-5px', marginBottom: '5px' }}>
                            <span onClick={handleLupaPassword} style={{ color: '#1DB954', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                                Lupa Password?
                            </span>
                        </div>
                    )}

                    <button type="submit" style={{padding: '12px', background: isRegister ? '#10b981' : '#60a5fa', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold'}}>
                        {isRegister ? "Daftar Sekarang" : "Masuk"}
                    </button>
                </form>

                <div style={{textAlign: 'center', margin: '15px 0', color: 'white'}}>atau</div>

                <button onClick={handleGoogle} style={{width: '100%', padding: '12px', background: 'white', border: 'none', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontWeight: 'bold', color: '#333'}}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" width="20" alt="" />
                    Login pakai Google
                </button>

                <p onClick={() => setIsRegister(!isRegister)} style={{textAlign: 'center', marginTop: '20px', fontSize: '13px', color: '#ffd700', cursor: 'pointer'}}>
                    {isRegister ? "Udah punya akun? Login aja" : "Belum punya akun? Daftar sini"}
                </p>
            </div>
        </div>
    );
};

export default Login;