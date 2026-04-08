import { useEffect, useState, useRef } from "react";
import styled from "styled-components";
import Countdown from "react-countdown";
import { Button, CircularProgress, Snackbar } from "@material-ui/core";
import Alert from "@material-ui/lab/Alert";

import * as anchor from "@project-serum/anchor";

import { LAMPORTS_PER_SOL } from "@solana/web3.js";

import { useWallet } from "@solana/wallet-adapter-react";
import { WalletDialogButton } from "@solana/wallet-adapter-material-ui";


// 

import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import Logo from '../src/components/layout/partials/Logo';
import TwitterImage from './assets/images/twitter.svg'

// import Header from '../src/components/layout/Header';

import Footer from '../src/components/layout/Footer';
import Hero from '../src/components/sections/Hero';
import FeaturesTiles from '../src/components/sections/FeaturesTiles';
import FeaturesSplit from '../src/components/sections/FeaturesSplit';
import Testimonial from '../src/components/sections/Testimonial';
import TextOne from '../src/components/sections/TextOne';
import TextTwo from '../src/components/sections/TextTwo';
import TextThree from '../src/components/sections/TextThree';


import ScrollReveal from './utils/ScrollReveal';

//

import {
  CandyMachine,
  awaitTransactionSignatureConfirmation,
  getCandyMachineState,
  mintOneToken,
  shortenAddress,
} from "./candy-machine";


const ConnectButton = styled(WalletDialogButton)``;

const CounterText = styled.span``; // add your styles here

const MintContainer = styled.div``; // add your styles here

const MintButton = styled(Button)``; // add your styles here

export interface HomeProps {
  candyMachineId: anchor.web3.PublicKey;
  config: anchor.web3.PublicKey;
  connection: anchor.web3.Connection;
  startDate: number;
  treasury: anchor.web3.PublicKey;
  txTimeout: number;
}

const Home = (props: HomeProps) => {
  const [balance, setBalance] = useState<number>();
  const [isActive, setIsActive] = useState(false); // true when countdown completes
  const [isSoldOut, setIsSoldOut] = useState(false); // true when items remaining is zero
  const [isMinting, setIsMinting] = useState(false); // true when user got to press MINT

  const className = ""
  const navPosition = ""
  const hideNav = false
  const hideSignin = false
  const bottomOuterDivider = false
  const bottomDivider = false
  const [isActiveMenu, setIsactiveMenu] = useState(false);

  const hamburger = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  const [alertState, setAlertState] = useState<AlertState>({
    open: false,
    message: "",
    severity: undefined,
  });

  const classes = classNames(
    'site-header',
    bottomOuterDivider && 'has-bottom-divider',
    className
  );

  const [startDate, setStartDate] = useState(new Date(props.startDate));

  const wallet = useWallet();
  const [candyMachine, setCandyMachine] = useState<CandyMachine>();

  const onMint = async () => {
    try {
      setIsMinting(true);
      if (wallet.connected && candyMachine?.program && wallet.publicKey) {
        const mintTxId = await mintOneToken(
          candyMachine,
          props.config,
          wallet.publicKey,
          props.treasury
        );

        const status = await awaitTransactionSignatureConfirmation(
          mintTxId,
          props.txTimeout,
          props.connection,
          "singleGossip",
          false
        );

        if (!status?.err) {
          setAlertState({
            open: true,
            message: "Congratulations! Mint succeeded!",
            severity: "success",
          });
        } else {
          setAlertState({
            open: true,
            message: "Mint failed! Please try again!",
            severity: "error",
          });
        }
      }
    } catch (error: any) {
      // // TODO: blech:
      let message = error.msg || "Minting failed! Please try again!";
      if (!error.msg) {
        if (error.message.indexOf("0x138")) {
        } else if (error.message.indexOf("0x137")) {
          message = `SOLD OUT!`;
        } else if (error.message.indexOf("0x135")) {
          message = `Insufficient funds to mint. Please fund your wallet.`;
        }
      } else {
        if (error.code === 311) {
          message = `SOLD OUT!`;
          setIsSoldOut(true);
        } else if (error.code === 312) {
          message = `Minting period hasn't started yet.`;
        }
      }

      setAlertState({
        open: true,
        message,
        severity: "error",
      });
    } finally {
      if (wallet?.publicKey) {
        const balance = await props.connection.getBalance(wallet?.publicKey);
        setBalance(balance / LAMPORTS_PER_SOL);
      }
      setIsMinting(false);
    }
  };
  useEffect(() => {
    isActiveMenu && openMenu();
    // document.addEventListener('keydown', keyPress);
    // document.addEventListener('click', clickOutside);
    return () => {
      // document.removeEventListener('keydown', keyPress);
      // document.removeEventListener('click', clickOutside);
      closeMenu();
    };
  });

  const openMenu = () => {
    document.body.classList.add('off-nav-is-active');
    // nav.current.style.maxHeight = nav.current.scrollHeight + 'px';
    setIsactiveMenu(true);
  }

  const closeMenu = () => {
    document.body.classList.remove('off-nav-is-active');
    // nav.current && (nav.current.style.maxHeight = null);
    setIsactiveMenu(false);
  }

  useEffect(() => {
    (async () => {
      if (wallet?.publicKey) {
        const balance = await props.connection.getBalance(wallet.publicKey);
        setBalance(balance / LAMPORTS_PER_SOL);
      }
    })();
  }, [wallet, props.connection]);

  useEffect(() => {
    (async () => {
      if (
        !wallet ||
        !wallet.publicKey ||
        !wallet.signAllTransactions ||
        !wallet.signTransaction
      ) {
        return;
      }

      const anchorWallet = {
        publicKey: wallet.publicKey,
        signAllTransactions: wallet.signAllTransactions,
        signTransaction: wallet.signTransaction,
      } as anchor.Wallet;

      const { candyMachine, goLiveDate, itemsRemaining } =
        await getCandyMachineState(
          anchorWallet,
          props.candyMachineId,
          props.connection
        );

      setIsSoldOut(itemsRemaining === 0);
      setStartDate(goLiveDate);
      setCandyMachine(candyMachine);
    })();
  }, [wallet, props.candyMachineId, props.connection]);

  return (
    <>
      {/* <Header navPosition="right" className="reveal-from-bottom" hideNav={false}
        hideSignin={false}
        bottomOuterDivider={false}
        bottomDivider={false} /> */}


      <header
        {...props}
        className={classes}
      >
        <div className="container">
          <div className={
            classNames(
              'site-header-inner',
              bottomDivider && 'has-bottom-divider'
            )}>
            <Logo className='' />
            {!hideNav &&
              <>
                <button
                  ref={hamburger}
                  className="header-nav-toggle"
                  onClick={isActive ? closeMenu : openMenu}
                >
                  <span className="screen-reader">Menu</span>
                  <span className="hamburger">
                    <span className="hamburger-inner"></span>
                  </span>
                </button>
                <nav
                  ref={nav}
                  className={
                    classNames(
                      'header-nav',
                      isActive && 'is-active'
                    )}>
                  <div className="header-nav-inner">
                    <ul className={
                      classNames(
                        'list-reset text-xs',
                        navPosition && `header-nav-${navPosition}`
                      )}>
                      <li>
                        {/* <Link to="#0" onClick={closeMenu}>Documentation</Link> */}
                      </li>
                    </ul>

                    <ul className="list-reset header-nav-right" style={{ padding: '0px', margin: '0px' }} >
                      <li style={{ padding: '0px', margin: '0px' }}>
                        <a href="https://twitter.com/allstaravatars" placeholder='Twitter' style={{ padding: '0px', margin: '0px' }}>
                          <img
                            src={TwitterImage}
                            alt="triangle with all three sides equal"
                            height="18"
                            width="32" />
                        </a>
                      </li>
                      <li style={{ padding: '0px', margin: '0px' }}>
                        <a href="https://discord.gg/DY2gut2SGj">
                          <svg
                            width="41"
                            height="25"
                            viewBox="0 0 71 55"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <title>Discord</title>
                            <g clip-path="url(#clip0)">
                              <path d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.9 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.9 37.3253 47.3178 37.3253Z" fill="#5865F2" />
                            </g>
                            <defs>
                              <clipPath id="clip0">
                                <rect width="71" height="55" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </a>
                      </li>
                    </ul>
                    {!hideSignin &&
                      <ul
                        className="list-reset header-nav-right"
                      >
                        <li>
                          {/* <Link to="#" className="button button-primary button-wide-mobile button-sm" style={{ backgroundColor: '#5865F2', borderRadius: '0%', color: 'white', textAlign: 'center', alignContent: 'center', height: '40px', border: '1px groove rgba(0,0,0,.1)', marginLeft: '11px' }} onClick={closeMenu}>Coming Soon</Link> */}

                          <MintContainer>
                            {!wallet.connected ? (
                              <ConnectButton>Connect Wallet</ConnectButton>
                            ) : (
                              <MintButton
                                disabled={isSoldOut || isMinting || !isActive}
                                onClick={onMint}
                                variant="contained"
                                style={{ backgroundColor: '#5865F2', borderRadius: '0%', color: 'white', textAlign: 'center', alignContent: 'center', height: '40px', border: '1px groove rgba(0,0,0,.1)', marginLeft: '11px' }}
                              >
                                {isSoldOut ? (
                                  "SOLD OUT"
                                ) : isActive ? (
                                  isMinting ? (
                                    <CircularProgress />
                                  ) : (
                                    "MINT"
                                  )
                                ) : (
                                  <Countdown
                                    date={startDate}
                                    onMount={({ completed }) => completed && setIsActive(true)}
                                    onComplete={() => setIsActive(true)}
                                    renderer={renderCounter}
                                  />
                                )}
                              </MintButton>
                            )}
                          </MintContainer>


                        </li>
                      </ul>}
                  </div>
                </nav>
              </>}
          </div>
        </div>
      </header>





      <Hero className="illustration-section-01" topOuterDivider={false}
        bottomOuterDivider={false}
        topDivider={false}
        bottomDivider={false}
        hasBgColor={false}
        invertColor={false} />
      <TextOne />
      <FeaturesTiles className=''
        topOuterDivider={false}
        bottomOuterDivider={false}
        topDivider={false}
        bottomDivider={false}
        hasBgColor={false}
        invertColor={false}
        pushLeft={true} />
      <TextTwo />
      <FeaturesSplit invertMobile topDivider imageFill className="illustration-section-02" topOuterDivider={false}
        bottomOuterDivider={false}
        bottomDivider={false}
        hasBgColor={false}
        invertColor={false}
        invertDesktop={true}
        alignTop={true} />
      <TextThree />
      <Testimonial className='' topOuterDivider={false}
        bottomOuterDivider={false}
        topDivider={true}
        bottomDivider={true}
        hasBgColor={false}
        invertColor={false}
        pushLeft={true} />
      <Footer className='' topDivider={false} topOuterDivider= {false} />

      <Snackbar
        open={alertState.open}
        autoHideDuration={6000}
        onClose={() => setAlertState({ ...alertState, open: false })}
      >
        <Alert
          onClose={() => setAlertState({ ...alertState, open: false })}
          severity={alertState.severity}
        >
          {alertState.message}
        </Alert>
      </Snackbar>

    </>
    // <main>
    //   {wallet.connected && (
    //     <p>Address: {shortenAddress(wallet.publicKey?.toBase58() || "")}</p>
    //   )}

    //   {wallet.connected && (
    //     <p>Balance: {(balance || 0).toLocaleString()} SOL</p>
    //   )}

    //   <MintContainer>
    //     {!wallet.connected ? (
    //       <ConnectButton>Connect Wallet</ConnectButton>
    //     ) : (
    //       <MintButton
    //         disabled={isSoldOut || isMinting || !isActive}
    //         onClick={onMint}
    //         variant="contained"
    //       >
    //         {isSoldOut ? (
    //           "SOLD OUT"
    //         ) : isActive ? (
    //           isMinting ? (
    //             <CircularProgress />
    //           ) : (
    //             "MINT"
    //           )
    //         ) : (
    //           <Countdown
    //             date={startDate}
    //             onMount={({ completed }) => completed && setIsActive(true)}
    //             onComplete={() => setIsActive(true)}
    //             renderer={renderCounter}
    //           />
    //         )}
    //       </MintButton>
    //     )}
    //   </MintContainer>

    //   <Snackbar
    //     open={alertState.open}
    //     autoHideDuration={6000}
    //     onClose={() => setAlertState({ ...alertState, open: false })}
    //   >
    //     <Alert
    //       onClose={() => setAlertState({ ...alertState, open: false })}
    //       severity={alertState.severity}
    //     >
    //       {alertState.message}
    //     </Alert>
    //   </Snackbar>
    // </main>
  );
};

interface AlertState {
  open: boolean;
  message: string;
  severity: "success" | "info" | "warning" | "error" | undefined;
}

const renderCounter = ({ days, hours, minutes, seconds, completed }: any) => {
  return (
    <CounterText>
      {hours} hours, {minutes} minutes, {seconds} seconds
    </CounterText>
  );
};

export default Home;
