import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../Firebase/firebase.config';

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const googleProvider = new GoogleAuthProvider()

    const createUser = (email, password) =>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInUser = (email, password) =>{
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const googleSignIn = () =>{
        return signInWithPopup(auth, googleProvider)
    }

    const signOutUser = () =>{
        setLoading(true)
        return signOut(auth)
        
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
            if(currentUser){
                const loggedUser = {email: currentUser.email} 
                fetch('http://localhost:3000/getToken',{
                    method: 'POST',
                    headers: {
                       'content-type': 'application/json'
                    },
                    body: JSON.stringify(loggedUser)
                })
                .then(res=>res.json())
                .then(data=>{
                    localStorage.setItem('token', data.token) 
                    setLoading(false)
                })
            }
            else(
                localStorage.removeItem('token')
            )
        })

        return ()=>{
            unsubscribe()
        }
    },[])

    const userInfo = {
        user, 
        createUser,
        signInUser,
        signOutUser,
        loading,
        setLoading,
        googleSignIn,

    }
    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;