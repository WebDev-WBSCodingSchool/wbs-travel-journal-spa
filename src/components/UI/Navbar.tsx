import { Link, NavLink } from 'react-router';

const Navbar = () => {
  const closeMenu = () => (document.activeElement as HTMLElement | null)?.blur();

  const links = (
    <>
      <li>
        <NavLink to='/'>Home</NavLink>
      </li>
      <li>
        <NavLink to='/create'>Create post</NavLink>
      </li>
      <li>
        <NavLink to='/register'>Register</NavLink>
      </li>
      <li>
        <NavLink to='/login'>Login</NavLink>
      </li>
    </>
  );

  return (
    <div className='navbar bg-base-100'>
      <div className='flex-1'>
        <Link to='/' className='btn btn-ghost text-xl'>
          Travel journal
          <span role='img' aria-labelledby='airplane'>
            🛫
          </span>
          <span role='img' aria-labelledby='heart'>
            ❤️
          </span>
        </Link>
      </div>
      <div className='flex-none'>
        <ul className='menu menu-horizontal hidden px-1 lg:flex'>{links}</ul>
        <div className='dropdown dropdown-end lg:hidden'>
          <div tabIndex={0} role='button' className='btn btn-ghost' aria-label='Open menu'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          </div>
          <ul
            tabIndex={-1}
            onClick={closeMenu}
            className='menu dropdown-content bg-base-100 rounded-box z-1 mt-3 w-56 p-2 shadow'
          >
            {links}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
