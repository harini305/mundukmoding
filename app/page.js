import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Story from '@/components/Story';
import Stay from '@/components/Stay';
import Coffee from '@/components/Coffee';
import Table from '@/components/Table';
import Days from '@/components/Days';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';
import Dialogs from '@/components/Dialogs';
import Motion from '@/components/Motion';
export default function Page() {
  return <><a className="skip" href="#story">Skip to content</a><Header />
    <main><Hero /><Story /><Stay /><Coffee /><Table /><Days /><Visit /></main>
    <Footer /><Dialogs /><Motion /></>;
}
