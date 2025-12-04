import { authenticate } from "../shopify.server";
import { useState, useEffect } from "react";
import styles from "./styles/styles.module.css";
import { useAppBridge } from "@shopify/app-bridge-react";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function Frontend() {
  const app = useAppBridge();
  const [settings, setSettings] = useState({
    titleText: "",
    initialMessage: "",
    secondInitialMessage: "",
    progressMessage: "",
    secondProgressMessage: "",
    goalAchievedMessage: "",
    number: 0,
    bgColor: "#ffffff",
    TextColor: "#000000",
    specialTextColor: "#ff0000",
    BarBgColor: "#ffffff",
    BarTextColor: "#000000",
    BarSpecialTextColor: "#ff0000",
    selectedFont: "roboto",
    selectedFontSize: "18px",
  });
  useEffect(() => {
    fetch("/api/shipping-bar/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          const s = data.settings;

          // Update the main settings object
          setSettings(s);

          // Update individual input states
          setTitleText(s.titleText || "My Bar.");
          setInitialMessage(s.initialMessage || "");
          setSecondInitialMessage(s.secondInitialMessage || "");
          setProgressMessage(s.progressMessage || "");
          setSecondProgressMessage(s.secondProgressMessage || "");
          setGoalAchievedMessage(
            s.goalAchievedMessage || "Congratulations, You Got Free Shipping!",
          );
          setNumber(s.number || 16);
          setbgColor(s.bgColor || "#ffffff");
          setTextColor(s.TextColor || "#000000");
          setSpecialTextColor(s.specialTextColor || "#ff0000");
          setBarBgColor(s.BarBgColor || "#ffffff");
          setBarTextColor(s.BarTextColor || "#000000");
          setBarSpecialTextColor(s.BarSpecialTextColor || "#ff0000");
          setSelectedFont(s.selectedFont || "Roboto");
          setSelectedFontSize(s.selectedFontSize || "18px");

          console.log("Fetched saved settings:", s);
        }
      })
      .catch((err) => console.error("Failed to fetch settings:", err));
  }, []);

  const fonts = [
    "Lato",
    "Roboto",
    "Josefin Sans",
    "Lobster",
    "Open Sans",
    "Poiret One",
    "Dancing Script",
    "Bangers",
    "Playfair Display",
    "Chewy",
    "Quicksand",
    "Great Vibes",
    "Righteous",
    "Crafty Girls",
    "Mystery Quest",
    "Montserrat",
    "Oswald",
    "Unica One",
    "Mulish",
    "Raleway",
    "Carter One",
    "Varela Round",
    "Julius Sans One",
  ];
  const [titleText, setTitleText] = useState("My Bar.");
  const [bgColor, setbgColor] = useState("#000000");

  const [TextColor, setTextColor] = useState("#000000");
  const [specialTextColor, setSpecialTextColor] = useState("#000000");

  const [number, setNumber] = useState(16);
  const [error, setError] = useState("");

  const [initialMessage, setInitialMessage] = useState("");
  const [secondInitialMessage, setSecondInitialMessage] = useState("");
  const [progressMessage, setProgressMessage] = useState("");
  const [secondProgressMessage, setSecondProgressMessage] = useState("");
  const [goalAchievedMessage, setGoalAchievedMessage] = useState(
    "Congratulations,You Got Free Shipping !",
  );

  const [BarBgColor, setBarBgColor] = useState("white");

  const [BarTextColor, setBarTextColor] = useState("#000000");

  const [BarSpecialTextColor, setBarSpecialTextColor] = useState("#000000");

  const [selectedFont, setSelectedFont] = useState("Roboto");

  const [selectedFontSize, setSelectedFontSize] = useState("18px");

  const validate = (value) => {
    const num = Number(value);

    if (isNaN(num) || num <= 0) {
      setError("Free Shipping Goal is required");
      setNumber(num);
    } else {
      setError("");
      setNumber(num);
    }
  };
  const handleTitleText = (e) => setTitleText(e.target.value);
  const handlebgColorChange = (e) => setbgColor(e.target.value);
  const handleTextColorChange = (e) => setTextColor(e.target.value);
  const handleSpecialTextColorChange = (e) =>
    setSpecialTextColor(e.target.value);

  const handleInitialMessage = (e) => setInitialMessage(e.target.value);
  const handleSecondInitialMessage = (e) =>
    setSecondInitialMessage(e.target.value);
  const handleProgressMessage = (e) => setProgressMessage(e.target.value);
  const handleSecondProgressMessage = (e) =>
    setSecondProgressMessage(e.target.value);
  const handleGoalAchievedMessage = (e) =>
    setGoalAchievedMessage(e.target.value);

  const handleBarBgColor = (e) => setBarBgColor(e.target.value);

  const handleFontFamily = (e) => setSelectedFont(e.target.value);

  const handleBarTextColor = (e) => setBarTextColor(e.target.value);

  const handleBarSpecialTextColor = (e) =>
    setBarSpecialTextColor(e.target.value);

  const handleFontSize = (e) => setSelectedFontSize(e.target.value);
  const handleSave = async () => {
    try {
      const payload = {
        ...settings,
        titleText,
        initialMessage,
        secondInitialMessage,
        progressMessage,
        secondProgressMessage,
        goalAchievedMessage,
        number,
        bgColor,
        TextColor,
        specialTextColor,
        BarBgColor,
        BarTextColor,
        BarSpecialTextColor,
        selectedFont,
        selectedFontSize,
      };

      console.log("coming hereeee-1");

      const response = await fetch("/api/shipping-bar/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        console.log("Settings saved successfully:", data);
        shopify.toast.show("Shipping Bar settings saved successfully!");
      } else {
        console.error("Failed", data);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <s-page>
      <s-section>
        <div className={styles.title}>
          <s-Heading>{titleText}</s-Heading>
          <button className={styles.activateBtn}>Activate</button>
        </div>
      </s-section>

      <s-section>
        <s-heading>Content Configuration</s-heading>
        {/* Title */}
        <s-text-field
          label="Title"
          value={titleText}
          placeholder="My First Free Shipping Bar"
          onInput={handleTitleText}
        />
        <s-text size="small" appearance="subdued">
          For your own internal reference - only you can see it
        </s-text>

        <div style={{ width: "25%", marginTop: "30px" }}>
          <s-number-field
            label="Free Shipping Goal"
            value={number}
            onChange={(e) => validate(e.target.value)}
            step={1}
            max={100}
          />
          {error && (
            <p style={{ color: "red", fontSize: "12px", marginTop: "5px" }}>
              {error}
            </p>
          )}
        </div>

        {/* MAIN BOX */}
        <div style={{ padding: "50px" }}>
          <s-box
            padding="base"
            background="subdued"
            border="base"
            borderRadius="base"
          >
            <s-stack gap="base">
              {/* Initial Message */}
              <div className={styles.row}>
                <s-text className={styles.label}>Initial Message</s-text>

                <div style={{ width: "100%" }}>
                  <s-text-field
                    style={{ width: "100%" }}
                    value={initialMessage}
                    onInput={handleInitialMessage}
                  />
                  <s-text size="small" appearance="subdued">
                    Display when cart is empty
                  </s-text>
                </div>

                <s-text>${number}</s-text>
                <s-text-field onInput={handleSecondInitialMessage} />
              </div>

              <s-divider />

              {/* Progress Message */}
              <div className={styles.row}>
                <s-text className={styles.label}>Progress Message</s-text>

                <div style={{ width: "100%" }}>
                  <s-text-field
                    style={{ width: "100%" }}
                    value={progressMessage}
                    onInput={handleProgressMessage}
                  />
                  <s-text size="small" appearance="subdued">
                    Displays when cart value is less than the goal
                  </s-text>
                </div>

                <s-text>${number - 1}</s-text>
                <s-text-field onInput={handleSecondProgressMessage} />
              </div>

              <s-divider />

              {/* Goal Achieved Message */}
              <div className={styles.row}>
                <s-text className={styles.label}>Goal Achieved Message</s-text>

                <div className={styles.fieldWrap}>
                  <s-text-field
                    style={{ width: "50%" }}
                    value={goalAchievedMessage}
                    onInput={handleGoalAchievedMessage}
                  />
                  <s-text size="small" appearance="subdued">
                    Displays when cart value is greater than the goal
                  </s-text>
                </div>
              </div>
            </s-stack>
          </s-box>
        </div>
      </s-section>

      {/* -------------STYLE CONFIGURATION---------- */}
      <s-section>
        <s-heading>Style Configuration</s-heading>
        <div className={styles.title}>
          <s-box
            padding="base"
            background="base"
            borderWidth="base"
            borderColor="base"
            borderRadius="base"
          >
            <s-block>
              <s-heading>Background Color</s-heading>

              <div className={styles.styleBox}>
                <input
                  type="color"
                  className={styles.colorInput}
                  value={bgColor}
                  onInput={handlebgColorChange}
                  onChange={handleBarBgColor}
                />

                <s-text-field value={bgColor} />
              </div>
            </s-block>
          </s-box>
          <s-box
            padding="base"
            background="base"
            borderWidth="base"
            borderColor="base"
            borderRadius="base"
          >
            <s-block>
              <s-heading>Text Color</s-heading>

              <div className={styles.styleBox}>
                <input
                  type="color"
                  className={styles.colorInput}
                  value={TextColor}
                  onInput={handleTextColorChange}
                  onChange={handleBarTextColor}
                />

                <s-text-field id="colorCode" value={TextColor}></s-text-field>
              </div>
            </s-block>
          </s-box>
          <s-box
            padding="base"
            background="base"
            borderWidth="base"
            borderColor="base"
            borderRadius="base"
          >
            <s-block>
              <s-heading>Special Text Color</s-heading>

              <div className={styles.styleBox}>
                <input
                  type="color"
                  className={styles.colorInput}
                  value={specialTextColor}
                  onInput={handleSpecialTextColorChange}
                  onChange={handleBarSpecialTextColor}
                />

                <s-text-field
                  id="colorCode"
                  value={specialTextColor}
                ></s-text-field>
              </div>
            </s-block>
          </s-box>
        </div>
      </s-section>

      {/* -------------FONT FAMILY---------- */}
      <s-section>
        <s-heading>Font Family</s-heading>
        <div className={styles.fontGrid} onClick={handleFontFamily}>
          {fonts.map((font) => (
            <button
              key={font}
              value={font}
              className={styles.fontBtn}
              style={{ fontFamily: `${font}` }}
            >
              {font}
            </button>
          ))}
        </div>
      </s-section>

      {/* -------------FONT SIZE---------- */}
      <s-section>
        <s-heading>Font Size</s-heading>
        <div className={styles.fontsize}>
          <s-select onChange={handleFontSize} value={selectedFontSize}>
            <s-option value="18px">18</s-option>
            <s-option value="19px">19</s-option>
            <s-option value="20px">20</s-option>
            <s-option value="21px">21</s-option>
            <s-option value="22px">22</s-option>
            <s-option value="23px">23</s-option>
            <s-option value="24px">24</s-option>
          </s-select>
        </div>
      </s-section>

      {/* -------------PREVIEW BLOCK---------- */}
      <s-section>
        <s-heading>Preview Block</s-heading>
        <s-box
          padding="base"
          background="base"
          borderWidth="base"
          borderColor="base"
          borderRadius="base"
        >
          <s-block>
            <s-heading>Initial Message</s-heading>
            <div
              className={styles.bar}
              style={{
                backgroundColor: BarBgColor,
                color: BarTextColor,
                fontFamily: selectedFont,
                fontSize: selectedFontSize,
              }}
            >
              <p style={{ marginTop: "10px" }}>
                {initialMessage || `Add items to get free shipping`}
                <span style={{ color: BarSpecialTextColor }}> ${number}</span>
                {secondInitialMessage}
              </p>
            </div>
          </s-block>
        </s-box>
        <s-box
          padding="base"
          background="base"
          borderWidth="base"
          borderColor="base"
          borderRadius="base"
        >
          <s-block>
            <s-heading>In Progress Message</s-heading>
            <div
              className={styles.bar}
              style={{
                backgroundColor: BarBgColor,
                color: BarTextColor,
                fontFamily: selectedFont,
                fontSize: selectedFontSize,
              }}
            >
              <p style={{ marginTop: "10px" }}>
                {progressMessage || "Just more to get free shipping "}
                <span style={{ color: BarSpecialTextColor }}>
                  ${number - 1}
                </span>
                {secondProgressMessage}
              </p>
            </div>
          </s-block>
        </s-box>
        <s-box
          padding="base"
          background="base"
          borderWidth="base"
          borderColor="base"
          borderRadius="base"
        >
          <s-block>
            <s-heading>Success Message</s-heading>
            <div
              className={styles.bar}
              style={{
                backgroundColor: BarBgColor,
                color: BarTextColor,
                fontFamily: selectedFont,
                fontSize: selectedFontSize,
              }}
            >
              <p style={{ marginTop: "10px" }}>
                {goalAchievedMessage || "Congratulations you got free shipping"}
              </p>
            </div>
          </s-block>
        </s-box>
        <button className={styles.updateBtn} onClick={handleSave}>
          Update
        </button>
      </s-section>
    </s-page>
  );
}

