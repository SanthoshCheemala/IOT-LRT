'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { loginUser } from '@/utils/api';
import * as motion from "framer-motion/client";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const LoginPage = () => {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        try {
            await loginUser(email, password);
            // localStorage.setItem('authToken', token);
            router.push('/dashboard');
        } catch (error) {
            console.log(error)
            setError('Invalid email or password');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex items-center justify-center h-screen bg-gradient-to-br from-pink-300 to-purple-400 mx-auto">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle>Welcome to the Library</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {error && <div className="text-red-500 mb-3">{error}</div>}
                        <Label htmlFor="Email" className='font-semibold'>Email</Label>
                        <Input
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Label htmlFor="Password" className='font-semibold'>Password</Label>
                        <Input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Button className="w-full mt-3" onClick={handleLogin}>Sign In</Button>
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    );
};

export default LoginPage;