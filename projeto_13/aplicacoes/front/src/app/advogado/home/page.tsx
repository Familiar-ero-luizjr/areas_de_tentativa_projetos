 'use client';
import {withRoleAuth} from '@/app/withAuth';import {HomeShell} from '@/app/styles/home';import {useStore} from '@/app/store/Context';import {useRouter} from 'next/navigation';import {logout} from '@/app/auth/usuarios';import {routes} from '@/app/utils/routes';import AppHeader from '@/app/components/Headers/AppHeader';
function Home(){const store=useStore(),router=useRouter();return <><AppHeader variant="board" profile="Advogado"/><HomeShell><h1>Em construção</h1><p>Home Advogado ainda não implementada no Front original.</p><button onClick={async()=>{await logout();store.setUser(null);router.replace(routes.login)}}>Sair</button></HomeShell></>}
export default withRoleAuth(Home,['advogado']);
