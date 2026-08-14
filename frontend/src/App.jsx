import { useEffect, useRef, useState } from 'react';
import { Routes, Route, Navigate, useNavigate, Outlet, useLocation } from 'react-router-dom';
import Cases from './components/Cases';
import Contacts from './components/Contacts';
import DialPad from './components/DialPad';
import History from './components/History';
import NavigationRail from './components/NavigationRail';
import Settings from './components/Settings';
import Timeline from './components/Timeline';
import Login from './components/Login';
import { callService } from './services/callService';
import { siprtcService } from './services/siprtcService';
import runtimeConfigService from './services/runtimeConfigService';

window.runtimeConfigService = runtimeConfigService;
window.refreshRuntimeConfiguration = async () => {
  return await runtimeConfigService.refresh();
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeTab = location.pathname.split('/')[1] || 'dialpad';
  const [callStatus, setCallStatus] = useState('idle');
  const [currentCall, setCurrentCall] = useState(null);
  const [callDuration, setCallDuration] = useState(0);
  const [dialNumber, setDialNumber] = useState('');
  const [agentState, setAgentState] = useState('');
  const [ongoingCallInfo, setOngoingCallInfo] = useState('');
  const [transcript, setTranscript] = useState('');
  const [isOnHold, setIsOnHold] = useState(false);

  const [sipUsername, setSipUsername] =
    useState('sip:SIP1784621849828@phone.dev.r1.scb-global.com');
  const [sipPassword, setSipPassword] = useState('0543232706');
  const [registrationStatus, setRegistrationStatus] = useState('unregistered');

  const timerRef = useRef(null);

  // const SALESFORCE_ORIGIN = 'https://orgfarm-04ae29aaeb-dev-ed.develop.lightning.force.com';

  function resetCall() {
    setCallStatus('idle');
    setCurrentCall(null);
    setCallDuration(0);
    setDialNumber('');
    setOngoingCallInfo('');
    setTranscript('');
    setIsOnHold(false);
  }

  useEffect(() => {
    siprtcService.initializeSDK().then((success) => {
      if (success) {
        console.log('SipRTC initialization successful');
      } else {
        console.log('SipRTC initialization failed');
      }
    }).catch((err) => {
      console.error('Failed to initialize SDK', err);
    });

    runtimeConfigService.initialize().catch((err) => {
      console.error('Failed to initialize Runtime Config', err);
    });
  }, []);

  useEffect(() => {
    siprtcService.onEvent((status, event) => {
      switch (status) {
        case 'connecting':
          console.log('[SDK] Connecting');
          setRegistrationStatus('connecting');
          break;
        case 'connected':
          console.log('[SDK] Connected');
          setRegistrationStatus('connected');
          break;
        case 'registered':
          console.log('[SDK] Registered');
          setRegistrationStatus('registered');
          siprtcService.getAgentCurrentState();
          break;
        case 'registration_failed':
          console.log('[SDK] Registration Failed');
          setRegistrationStatus('registration_failed');
          break;
        case 'disconnected':
          console.log('[SDK] Disconnected');
          setRegistrationStatus('disconnected');
          break;
        case 'unregistered':
          console.log('[SDK] Unregistered');
          setRegistrationStatus('unregistered');
          break;
        case 'ringing':
          navigate('/dialpad');
          setCallStatus('outbound_calling');
          if (event && event.remoteuser) {
            setCurrentCall({ phone: event.remoteuser });
          }
          break;
        case 'incomingcall':
          navigate('/dialpad');
          setCallStatus('incoming');
          if (event && event.remoteuser) {
            setCurrentCall({ phone: event.remoteuser });
          }
          break;
        case 'confirmed':
          navigate('/dialpad');
          setCallStatus('connected');
          setIsOnHold(false);
          if (event) {
            setOngoingCallInfo(JSON.stringify(event));
          }
          break;
        case 'ended':
        case 'failed':
        case 'cancelled':
        case 'rejected':
          resetCall();
          break;
        case 'agentCurrentState':
          if (event && event.activity_name) setAgentState(event.activity_name);
          break;
        case 'liveTranscript':
          if (event && event.transcript) setTranscript(event.transcript);
          break;
        default:
          break;
      }
    });
  }, []);

  const handleRegister = () => {
    if (!sipUsername || !sipPassword) return;
    setRegistrationStatus('connecting');
    console.log('[SDK] Connecting');
    siprtcService.registerUser(sipUsername, sipPassword);
  };

  const handleLogout = () => {
    resetCall();
    siprtcService.unregister();
    setRegistrationStatus('unregistered');
    navigate('/login');
  };

  useEffect(() => {
    window.startOutboundCall = (phone, contact_name) => {
      navigate('/dialpad');

      setDialNumber(phone);

      setCallStatus('outbound_calling');

      setCurrentCall({
        phone,
        customer_name: contact_name
      });

      console.log('CRM initiated outbound call:', phone);

      siprtcService.call(phone);
    };
  }, []);

  useEffect(() => {
    const handleMessage = (data) => {
      console.log('BUILD CHECK v7', new Date().toISOString());
      console.log('Incoming data:', data, 'BUILD:', data.build);

      if (data.type === "incoming_call") {

        // Always show incoming call
        navigate("/dialpad");
        setCallStatus("incoming");

        setCurrentCall({
          customer_name: data.customer_name,
          phone: data.phone,
          ticket_id: data.ticket_id,
        });

        // Only control the CRM navigation
        if (runtimeConfigService.isFeatureEnabled("screen_pop")) {
          window.top.postMessage(
            {
              type: "incoming_call",
              phone: data.phone,
              customer_name: data.customer_name,
              ticket_id: data.ticket_id,
            },
            '*'
          );

          console.log("Salesforce Screen Pop triggered");
        } else {
          console.log("Screen Pop disabled");
        }
      } else if (data.type === 'outbound_call_started') {
        navigate('/dialpad');
        setCallStatus('outbound_calling');
        setCurrentCall((prev) => ({
          ...prev,
          phone: data.phone,
        }));
      } else if (data.type === 'outbound_call_ended') {
        if (currentCall && currentCall.phone === data.phone) {
          resetCall();
        }
      } else if (data.type === 'dial_call') {

        if (
          callStatus === 'outbound_calling' ||
          callStatus === 'connected'
        ) {
          console.log('Ignoring duplicate dial_call');
          return;
        }

        console.log('Click-to-call event received', data);


        if (!runtimeConfigService.isFeatureEnabled('click_to_call')) {
          console.log('Click-to-call disabled by Portal');
          return;
        }

        setCurrentCall({
          phone: data.phone,
          customer_name: data.contact_name,
        });

        window.startOutboundCall(
          data.phone,
          data.contact_name
        );
      }
    };
    console.log(
      "WEBSOCKET HANDLER REGISTERED",
      new Date().toISOString()
    );

    callService.connect(handleMessage);

    return () => {
      callService.disconnect();
      clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (callStatus === 'connected') {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [callStatus]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleAccept = () => {
    const ret = siprtcService.answer();
    if (ret === 'success') {
      window.top.postMessage(
        {
          type: 'call_accepted',
          phone: currentCall?.phone,
          ticket_id: currentCall?.ticket_id,
        },
        '*'
      );
    }
  };

  const handleReject = () => {
    const ret = siprtcService.reject();
    if (ret === 'success') {
      window.top.postMessage(
        {
          type: 'call_rejected',
          phone: currentCall?.phone,
        },
        '*'
      );
    }
  };

  const handleEndCall = () => {
    const ret = siprtcService.hangup();
    if (ret === 'success') {
      window.top.postMessage(
        {
          type: 'call_ended',
          phone: currentCall?.phone,
        },
        '*'
      );
    }
  };

  const handleEndOutboundCall = () => {
    siprtcService.hangup();
  };

  const handleDialClick = (digit) => {
    setDialNumber((prev) => prev + digit);
  };

  const handleDialClear = () => {
    setDialNumber('');
  };

  const handleDialBackspace = () => {
    setDialNumber((prev) => prev.slice(0, -1));
  };

  const handleInitiateCall = () => {
    if (!dialNumber) return;
    console.log('[SDK] Calling ...');
    siprtcService.call(dialNumber);
  };

  const handleHold = () => {
    siprtcService.hold();
    setIsOnHold(true);
  };

  const handleUnhold = () => {
    siprtcService.unhold();
    setIsOnHold(false);
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={
          registrationStatus === 'registered' ? (
            <Navigate to="/dialpad" replace />
          ) : (
            <Login
              sipUsername={sipUsername}
              sipPassword={sipPassword}
              registrationStatus={registrationStatus}
              onUsernameChange={setSipUsername}
              onPasswordChange={setSipPassword}
              onRegister={handleRegister}
            />
          )
        }
      />
      <Route
        path="/"
        element={
          registrationStatus === 'registered' ? (
            <div className="min-h-screen flex items-stretch justify-start bg-transparent">
              <main className="w-full max-w-[442px] min-h-screen bg-white flex border-l border-r border-[#0f172a14] shadow-[0_0_0_1px_rgba(15,23,42,0.02)]">
                <div className="w-[calc(100%-60px)] max-[460px]:w-[calc(100vw-56px)] min-w-0 relative flex flex-col">
                  <Outlet />
                </div>
                <NavigationRail activeTab={activeTab} />
              </main>
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route index element={<Navigate to="/dialpad" replace />} />
        <Route
          path="dialpad"
          element={
            <DialPad
              registrationStatus={registrationStatus}
              callStatus={callStatus}
              currentCall={currentCall}
              callDuration={callDuration}
              dialNumber={dialNumber}
              agentState={agentState}
              ongoingCallInfo={ongoingCallInfo}
              transcript={transcript}
              isOnHold={isOnHold}
              formatTime={formatTime}
              onDialChange={setDialNumber}
              onDialClick={handleDialClick}
              onBackspace={handleDialBackspace}
              onClear={handleDialClear}
              onCall={handleInitiateCall}
              onAccept={handleAccept}
              onReject={handleReject}
              onEndCall={callStatus === 'outbound_calling' ? handleEndOutboundCall : handleEndCall}
              onHold={handleHold}
              onUnhold={handleUnhold}
              onMute={() => siprtcService.mute()}
              onUnmute={() => siprtcService.unmute()}
              onGetState={() => siprtcService.getAgentCurrentState()}
              onMarkAvailable={() => siprtcService.setAgentState('Available')}
              onIncreaseWrapup={() => siprtcService.increaseWrapupTime()}
              onCompleteAfterCall={resetCall}
            />
          }
        />
        <Route path="contacts" element={<Contacts />} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="cases" element={<Cases />} />
        <Route path="history" element={<History />} />
        <Route path="settings" element={<Settings agentState={agentState} onStateChange={(state) => siprtcService.setAgentState(state)} onLogout={handleLogout} />} />
      </Route>
    </Routes>
  );
}

export default App;