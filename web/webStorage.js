//Select the elements
const storeSession =
    document.getElementById("storeSession");

const storeLocal =
    document.getElementById("storeLocal");

const getSession =
    document.getElementById("getSession");

const getLocal =
    document.getElementById("getLocal");

const result =
    document.getElementById("result");

storeSession.addEventListener(
    "click",
    function()
    {
        const key = document.getElementById("sessionKey").value;
        const value =  document.getElementById("sessionValue").value;
        sessionStorage.setItem(key, value);
        document.getElementById("sessionKey").value = "";
        document.getElementById("sessionValue").value = "";
    }
)

storeLocal.addEventListener(
    "click",
    function()
    {
        const key =
            document.getElementById("localKey").value;

        const value =
            document.getElementById("localValue").value;

        localStorage.setItem(key, value);
        document.getElementById("localKey").value = "";
        document.getElementById("localValue").value = "";
    }
);

getSession.addEventListener(
    "click",
    function()
    {
        const key =
            document.getElementById("getSessionKey").value;

        const value =
            sessionStorage.getItem(key);

        result.textContent =
            `Session value: ${value}`;
    }
);

getLocal.addEventListener(
    "click",
    function()
    {
        const key =
            document.getElementById("getLocalKey").value;

        const value =
            localStorage.getItem(key);

        result.textContent =
            `Local value: ${value}`;
    }
);

