import Logo from '../layouts/Logo';

function Footer() {
  return (
    <footer className='mb-15 px-5 md:mb-0 w-full bg-white text-center text-sm text-muted-foreground backdrop-blur-sm mt-auto'>
      <div className=' container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:flex-row'>
        <div className='flex justify-between  gap-4 w-full items-center  text-xs'>
          <Logo className='' />
          <ul className=' flex items-center gap-2 md:flex-row md:gap-4'>
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
          </ul>
          <div className=''>
            <p>
              <a href=''>Xtrue</a> Copyright © 2025
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
