import useAuth from '@/auth/store'
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { refreshToken } from '@/services/AuthService';

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

export default function OAuthSuccess() {

    const [IsRefreshing, setIsRefreshing] = useState<boolean>(false)
    const navigate = useNavigate();
    const changeLocalLoginData = useAuth((state) => state.changeLocalLoginData);
    useEffect(() => {

        async function getAccessToken() {

            if (!IsRefreshing) {
                setIsRefreshing(true);
                try {
                    const response = await refreshToken();
                    changeLocalLoginData(
                        response.accessToken,
                        response.user,
                        true
                    );
                    toast.success("Logged in successfully");
                    navigate("/dashboard", { replace: true });
                } catch (error) {
                    toast.error("error while login..")
                    navigate("/login", { replace: true });
                    console.log(error);

                }
            }

        }
        getAccessToken();
    }, [])

    return (
        <div className="flex flex-col items-center gap-4" >
            <Button disabled size="sm">
                <Spinner data-icon="inline-start" />
                 Please Wait.....
            </Button>
        </div>
    )
}
