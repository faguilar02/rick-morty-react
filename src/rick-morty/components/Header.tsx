export const Header = () => {
  return (
    <>
      <header className="sticky top-0 z-50 w-full flex flex-col items-center gap-2 pt-6  bg-gradient-to-b from-blue-900 via-purple-900 to-transparent backdrop-blur-sm">
        <img src="images/logo.png" alt="rick and morty logo" className="h-28" />
      </header>
      <p className="text-green-500 text-xl font-bold">
        Explorador de Personajes
      </p>
    </>
  );
};
