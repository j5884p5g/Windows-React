import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Battery from "../../components/shared/Battery";
import { Icon, Image } from "../../utils/general";
import "./back.scss";

export const Background = () => {
  const wall = useSelector((state) => state.wallpaper);
  const dispatch = useDispatch();

  return (
    <div
      className="background"
      style={{
        backgroundImage: `url(img/wallpaper/${wall.src})`,
      }}
    ></div>
  );
};

export const BootScreen = (props) => {
  const dispatch = useDispatch();
  const wall = useSelector((state) => state.wallpaper);
  const [blackout, setBlackOut] = useState(false);

  useEffect(() => {
    if (props.dir < 0) {
      setTimeout(() => {
        console.log("blackout");
        setBlackOut(true);
      }, 4000);
    }
  }, [props.dir]);

  useEffect(() => {
    if (props.dir < 0) {
      if (blackout) {
        if (wall.act == "restart") {
          setTimeout(() => {
            setBlackOut(false);
            setTimeout(() => {
              dispatch({ type: "WALLBOOTED" });
            }, 4000);
          }, 2000);
        }
      }
    }
  }, [blackout]);

  return (
    <div className="bootscreen">
      <div className={blackout ? "hidden" : ""}>
        <Image src="asset/bootlogo" w={180} />
        <div className="mt-48" id="loader">
          <svg
            className="progressRing"
            height={48}
            width={48}
            viewBox="0 0 16 16"
          >
            <circle cx="8px" cy="8px" r="7px"></circle>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const LockScreen = (props) => {
  const wall = useSelector((state) => state.wallpaper);
  const [lock, setLock] = useState(false);
  const [unlocked, setUnLock] = useState(false);
  const [password, setPass] = useState("");
  const [passType, setType] = useState(1);
  const [forgot, setForget] = useState(false);
  const dispatch = useDispatch();

  // Demo: clave fija. Si quieres .env: const LOCK_CODE = import.meta.env.VITE_LOCK_CODE || "1234";
  const LOCK_CODE = "1234";
  const [error, setError] = useState("");

  const userName = useSelector((state) => state.setting.person.name);

  const action = (e) => {
    var act = e.target.dataset.action,
      payload = e.target.dataset.payload;

    if (act == "splash") setLock(true);
    else if (act == "inpass") {
      var val = e.target.value;
      if (!passType) {
        val = val.substring(0, 4);
        val = !Number(val) ? "" : val;
      }
      setPass(val);
    } else if (act == "forgot") setForget(true);
    else if (act == "pinlock") setType(0);
    else if (act == "passkey") setType(1);

    if (act == "pinlock" || act == "passkey") setPass("");
  };

  const proceed = () => {
    if (password === LOCK_CODE) {
      setError("");
      setUnLock(true);
      setTimeout(() => {
        dispatch({ type: "WALLUNLOCK" });
      }, 600);
    } else {
      setError("Contraseña incorrecta");
    }
  };

  const action2 = (e) => {
    if (e.key == "Enter") proceed();
  };

  return (
    <div
      className={"lockscreen " + (props.dir == -1 ? "slowfadein" : "")}
      data-unlock={unlocked}
      style={{
        backgroundImage: `url(${`img/wallpaper/lock.jpg`})`,
      }}
      onClick={action}
      data-action="splash"
      data-blur={lock}
    >
      <div className="splashScreen mt-40" data-faded={lock}>
        <div className="text-6xl font-semibold text-gray-100">
          {new Date().toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "numeric",
            hour12: true,
          })}
        </div>
        <div className="text-lg font-medium text-gray-200">
          {new Date().toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      <div
        className="fadeinScreen flex flex-col items-center"
        data-faded={!lock}
        data-unlock={unlocked}
      >
        <Image
          className="rounded-full overflow-hidden border border-gray-300 shadow-lg"
          src="img/asset/prof.jpg"
          w={140}
          ext
        />
        <div className="mt-6 text-2xl font-medium text-gray-200">
          {userName}
        </div>

        <div
          className="flex items-center mt-6 signInBtn hidden"
          aria-hidden="true"
        >
          Sign in
        </div>

        <div className="relative mt-6 flex items-center">
          <input
            type={passType ? "password" : "text"}
            value={password}
            onChange={action}
            data-action="inpass"
            onKeyDown={action2}
            placeholder={passType ? "Contraseña" : "PIN"}
            className="w-80 px-4 py-2 bg-black/30 border border-gray-500 rounded text-gray-100 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <Icon
            className="absolute right-3 cursor-pointer"
            fafa="faArrowRight"
            width={16}
            color="rgba(200, 200, 200, 0.85)"
            onClick={proceed}
          />
        </div>

        <div
          className="mt-4 text-sm text-blue-400 cursor-pointer hover:underline"
          onClick={() => setForget((s) => !s)}
        >
          Recuperar contraseña
        </div>

        {forgot && (
          <div className="mt-3 text-sm text-gray-200 bg-black/30 px-3 py-2 rounded text-center max-w-md">
            Pista: la clave de la demo es 1234
          </div>
        )}

        <div className="text-xs text-gray-400 mt-6">Sign-in options</div>
        <div className="lockOpt flex">
          <Icon
            src="pinlock"
            onClick={action}
            ui
            width={36}
            click="pinlock"
            payload={passType == 0}
          />
          <Icon
            src="passkey"
            onClick={action}
            ui
            width={36}
            click="passkey"
            payload={passType == 1}
          />
        </div>
      </div>

      <div className="bottomInfo flex">
        <Icon className="mx-2" src="wifi" ui width={16} invert />
        <Battery invert />
      </div>
    </div>
  );
};
