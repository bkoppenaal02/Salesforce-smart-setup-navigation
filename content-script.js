NodeList.prototype.some = Array.prototype.some;
String.prototype.getLinkWithoutLastSlash = function () {
    return this.includes("/") ? this.substring(0, this.lastIndexOf("/")) : this;
};

const tabMap = {
    Home: "SetupOneHome",
    "Object Manager": "ObjectManager",
    "Schema Builder": "SchemaBuilder",
    "Flows": "Flows",
    "Custom Metadata Types": "CustomMetadata",
    "Deployment Status": "DeployStatus",
    "Profiles": "EnhancedProfiles",
    "Process Builder": "ProcessAutomation",
    "Permission Sets": "PermSets",
    "Permission Set Groups": "PermSetGroups",
    "Public Groups": "PublicGroups",
    Queues: "Queues",
    Roles: "Roles",
    Users: "ManageUsers",
    "Apex Exception Emails": "ApexExceptionEmail",
    "Classic Email Templates": "CommunicationTemplatesEmail",
    Picklists: "Picklists",
    "Approval Processes": "ApprovalProcesses",
    "Inbound Change Sets": "InboundChangeSet",
    "Outbound Change Sets": "OutboundChangeSet",
    "Apex Test Execution": "ApexTestQueue",
    "Enhanced Profiles": "Enhanced Profiles",
    "Time-Based Workflow": "DataManagementManageWorkflowQueue",
    "Prompt Builder": "EinsteinPromptStudio",
    "Agentforce Agents": "EinsteinCopilot",
    "Agentforce Assets": "AgentAssetLibrary"
};

let tabsStorage = [];

const checkingIfPageIsLoadedAlready = setInterval(() => {
    const tabBarItem = getTabBarItem();

    if (tabBarItem !== undefined) {
        clearInterval(checkingIfPageIsLoadedAlready);
        reloadTabs(tabBarItem);
    }
}, 1000);

function reloadTabs(tabBarItem) {
    chrome.storage.sync.get("sfsn-tabs", function (result) {
        const tabs = result["sfsn-tabs"];

        if (tabs === undefined || tabs === null || tabs?.length === 0) {
            tabsStorage = ["Home", "Object Manager"];
        } else {
            tabsStorage = JSON.parse(tabs);
        }

        processTabBarItem(tabBarItem);
    });
}

function getTabBarItem() {
    const tabBarItems = document.getElementsByClassName(
        "tabBarItems slds-grid"
    );

    tabBarItems[0].style = "overflow-x: auto";
    tabBarItems[0].style = "overflow-y: hidden";

    return tabBarItems[0];
}

function processTabBarItem(tabBarItem) {
    removeHomeTab(tabBarItem);

    const allTabs = [...tabsStorage];

    for (const tab of allTabs) {
        const tabApi = tabMap[tab];

        tabBarItem.appendChild(createTab(tab, tabApi));
    }

    tabBarItem.appendChild(createNavSettingsButton());

    checkWhichTabIsActive(tabBarItem);
}

function removeHomeTab(tabBarItems) {
    for (let i = tabBarItems.childNodes.length; i >= 0; i--) {
        if (tabBarItems.childNodes[i] !== undefined) {
            tabBarItems.removeChild(tabBarItems.childNodes[i]);
        }
    }
}

function createTab(label, link) {
    const spanItem = document.createElement("span");
    spanItem.className = "title slds-truncate";
    spanItem.innerHTML = label;

    const aItem = document.createElement("a");
    aItem.role = "tab";
    aItem.className = "tabHeader slds-context-bar__label-action";
    aItem.href = `/lightning/setup/${link}/home`;
    aItem.appendChild(spanItem);

    const liItem = document.createElement("li");
    liItem.className =
        "oneConsoleTabItem tabItem slds-context-bar__item borderRight active hideAnimation  navexConsoleTabItem";
    liItem.role = "presentation";
    liItem.appendChild(aItem);

    return liItem;
}

function checkWhichTabIsActive(tabBarItems) {
    tabBarItems.childNodes.forEach((tabBarItem) => {
        tabBarItem.childNodes.forEach((aItem) => {
            if (aItem.nodeName === "A") {
                if (
                    aItem.href.getLinkWithoutLastSlash() ===
                    window.location.href.getLinkWithoutLastSlash()
                ) {
                    aItem.parentNode.className += " slds-is-active";
                }
            }
        });
    });
}

function createNavSettingsButton() {
    const spanItem = document.createElement("span");
    spanItem.className = "title slds-truncate";
    spanItem.innerHTML = "Navbar Settings";

    const aItem = document.createElement("a");
    aItem.role = "tab";
    aItem.className = "tabHeader slds-context-bar__label-action";
    aItem.onclick = () => openSettingsModal([]);
    aItem.appendChild(spanItem);

    const liItem = document.createElement("li");
    liItem.className =
        "oneConsoleTabItem tabItem slds-context-bar__item borderRight active hideAnimation  navexConsoleTabItem";
    liItem.role = "presentation";
    liItem.appendChild(aItem);

    return liItem;
}

function openSettingsModal(additionalTabs = []) {
    const selectedTabs =
        additionalTabs.length > 0 ? additionalTabs : [...tabsStorage];

    const mainModalContainer = document.createElement("div");
    mainModalContainer.id = "main-modal-container";

    const modalGlass = document.createElement("div");
    modalGlass.className =
        "modal-glass slds-backdrop fadein slds-backdrop--open";

    const modal = document.createElement("div");
    modal.className = "panel slds-modal slds-fade-in-open";
    modal.style = "opacity: 1";

    const modalContainer = document.createElement("div");
    modalContainer.className = "modal-container slds-modal__container";

    const modalHeader = document.createElement("div");
    modalHeader.className = "modal-header slds-modal__header";

    const header = document.createElement("h2");
    header.className = "title slds-text-heading--medium slds-hyphenate";
    header.innerText = "Edit Setup Navigation Items";

    const modalCloseButton = document.createElement("button");
    modalCloseButton.className =
        "slds-button slds-button--icon-inverse slds-modal__close uiButton--modal-closeBtn uiButton";
    modalCloseButton.innerText = "Close";
    modalCloseButton.onclick = () => {
        document.body.removeChild(mainModalContainer);
    };

    const modalBodyContainer2 = document.createElement("div");
    modalBodyContainer2.className =
        "modal-body scrollable slds-modal__content  slds-p-around--none slds-scrollable_none slds-grid grid--vertical";

    const modalBodyContainer3 = document.createElement("div");

    modalBodyContainer3.className =
        "slds-grid slds-grid_vertical slds-container_fluid oneEditMyNav";
    const modalBodyContainer4 = document.createElement("div");
    modalBodyContainer4.style =
        "flex-direction: row; display: flex; justify-content: center; margin: 10px";

    const titleButton = document.createElement("button");
    titleButton.className = "slds-button slds-button_neutral button";
    titleButton.innerText = "Select tabs to display";
    titleButton.onclick = openMoreTabsPanel;

    const modalBodyContainer = document.createElement("div");
    modalBodyContainer.className =
        "slds-grid slds-grid_vertical slds-container_fluid  oneDragAndDropEditList";

    const modalBodyTitle = document.createElement("h2");
    modalBodyTitle.className = "slds-text-title_caps slds-col";
    modalBodyTitle.innerText = `NAVIGATION ITEMS (${selectedTabs.length})`;
    modalBodyTitle.style =
        "flex-direction: column; display: flex; justify-content: center";

    const bodyListContainer = document.createElement("div");
    bodyListContainer.className = "slds-show itemList";

    const bodyOrderedList = document.createElement("ol");
    bodyOrderedList.id = "ordered-list";
    bodyOrderedList.className = "slds-show itemList";
    bodyOrderedList.addEventListener("DOMSubtreeModified", (e) => {
        checkIfOrderHasBeenChanged(e);
    });

    let currentlyDraggedIndex = -1;
    let currentlyDragged;

    selectedTabs.forEach((tabName, index) => {
        const tab = document.createElement("li");
        tab.className = "item slds-border--bottom oneDragAndDropEditItem";
        tab.draggable = true;
        tab.role = "option";
        tab.index = index;
        tab.setAttribute("tabIndex", index);
        tab.setAttribute("tabName", tabName);

        tab.addEventListener("dragstart", ({ target }) => {
            currentlyDraggedIndex = target.index;
            currentlyDragged = target;
        });

        tab.addEventListener("dragover", (event) => {
            event.preventDefault();
        });

        tab.addEventListener("drop", ({ target }) => {
            reorderElements(target, currentlyDragged, currentlyDraggedIndex);
        });

        const span1 = document.createElement("span");
        span1.className =
            "slds-lookup__item-action slds-media slds-media--center";

        const textContainer = document.createElement("div");
        textContainer.className = "slds-media__body";

        const textContainer2 = document.createElement("div");
        textContainer2.className = "slds-show slds-truncate";

        const textContainer3 = document.createElement("div");
        textContainer3.className = "slds-lookup__result-text";
        textContainer3.setAttribute("tabIndex", index);
        textContainer3.innerText = tabName;

        textContainer2.appendChild(textContainer3);
        textContainer.appendChild(textContainer2);
        span1.appendChild(textContainer);
        tab.appendChild(span1);

        bodyOrderedList.appendChild(tab);
    });

    const modalFooterContainer = document.createElement("div");
    modalFooterContainer.className = "modal-footer slds-modal__footer";

    const cancelButton = document.createElement("button");
    cancelButton.className =
        "slds-button slds-button--neutral uiButton uiButton--default uiButton--neutral button--neutral";
    cancelButton.onclick = () => {
        document.body.removeChild(mainModalContainer);
    };
    cancelButton.innerText = "Cancel";

    const saveButton = document.createElement("button");
    saveButton.className =
        "slds-button slds-button--neutral uiButton uiButton--default uiButton--brand button-brand editMyNavSave uiButton";
    saveButton.onclick = () => {
        const tabs = document.getElementById("ordered-list");

        const tabsOrder = [];
        tabs.childNodes.forEach((tab) => {
            tabsOrder.push(tab.getAttribute("tabName"));
        });

        chrome.storage.sync.set({ "sfsn-tabs": JSON.stringify(tabsOrder) });

        document.body.removeChild(mainModalContainer);
        reloadTabs(getTabBarItem());
    };
    saveButton.innerText = "Save";

    if (additionalTabs.length === 0) {
        saveButton.disabled = true;
    }

    saveButton.id = "save-button";

    modalFooterContainer.appendChild(cancelButton);
    modalFooterContainer.appendChild(saveButton);
    bodyListContainer.appendChild(bodyOrderedList);
    modalBodyContainer3.appendChild(modalBodyContainer4);
    modalBodyContainer4.appendChild(modalBodyTitle);
    modalBodyContainer4.appendChild(titleButton);
    modalBodyContainer3.appendChild(bodyListContainer);
    modalBodyContainer2.appendChild(modalBodyContainer3);
    modalBodyContainer.appendChild(modalBodyContainer2);
    modalHeader.appendChild(modalCloseButton);
    modalHeader.appendChild(header);
    modalContainer.appendChild(modalHeader);
    modalContainer.appendChild(modalBodyContainer);
    modalContainer.appendChild(modalFooterContainer);
    modal.appendChild(modalContainer);
    mainModalContainer.appendChild(modalGlass);
    mainModalContainer.appendChild(modal);
    document.body.appendChild(mainModalContainer);
}

function checkIfOrderHasBeenChanged(e) {
    let wasChanged = false;

    const { childNodes } = e.target;

    for (let i = 0; i < childNodes.length; i++) {
        const childNode = childNodes[i];

        if (i !== childNode.index) {
            wasChanged = true;
            break;
        }
    }

    const saveButton = document.getElementById("save-button");

    if (wasChanged) {
        saveButton.removeAttribute("disabled");
        fixTabIndexes();
    }
}

function fixTabIndexes() {
    const orderedList = document.getElementById("ordered-list");
    orderedList.childNodes.forEach((childNode, index) => {
        childNode.setAttribute("tabindex", index);
        childNode.index = index;
    });
}

function reorderElements(node, currentlyDragged, currentlyDraggedIndex) {
    if (
        node.className.includes(
            "item slds-border--bottom oneDragAndDropEditItem"
        )
    ) {
        if (currentlyDraggedIndex > node.tabIndex) {
            node.before(currentlyDragged);
        } else if (currentlyDraggedIndex < node.tabIndex) {
            node.after(currentlyDragged);
        }
    } else {
        reorderElements(
            node.parentNode,
            currentlyDragged,
            currentlyDraggedIndex
        );
    }
}

function closeMoreTabsPanel() {
    const container = document.getElementById("more-tabs-panel");
    document.body.removeChild(container);
}

function openMoreTabsPanel() {
    const navSettingsModal = document.getElementById("main-modal-container");
    document.body.removeChild(navSettingsModal);

    const mainModalContainer = document.createElement("div");
    mainModalContainer.id = "more-tabs-panel";

    const modalGlass = document.createElement("div");
    modalGlass.className =
        "modal-glass slds-backdrop fadein slds-backdrop--open";

    const modal = document.createElement("div");
    modal.className = "panel slds-modal slds-fade-in-open";
    modal.style = "opacity: 1";

    const modalContainer = document.createElement("div");
    modalContainer.className = "modal-container slds-modal__container";

    const modalHeader = document.createElement("div");
    modalHeader.className = "modal-header slds-modal__header";

    const header = document.createElement("h2");
    header.className = "title slds-text-heading--medium slds-hyphenate";
    header.innerText = "Select items to be displayed";

    const modalCloseButton = document.createElement("button");
    modalCloseButton.className =
        "slds-button slds-button--icon-inverse slds-modal__close uiButton--modal-closeBtn uiButton";
    modalCloseButton.innerText = "Close";
    modalCloseButton.onclick = closeMoreTabsPanel;

    const modalBodyContainer2 = document.createElement("div");
    modalBodyContainer2.className =
        "modal-body scrollable slds-modal__content  slds-p-around--none slds-scrollable_none slds-grid grid--vertical";

    const modalBodyContainer3 = document.createElement("div");

    modalBodyContainer3.className =
        "slds-grid slds-grid_vertical slds-container_fluid oneEditMyNav";
    const modalBodyContainer4 = document.createElement("div");
    modalBodyContainer4.style =
        "flex-direction: row; display: flex; justify-content: center;";

    const modalBodyContainer = document.createElement("div");
    modalBodyContainer.className =
        "slds-grid slds-grid_vertical slds-container_fluid  oneDragAndDropEditList";

    const modalFooterContainer = document.createElement("div");
    modalFooterContainer.className = "modal-footer slds-modal__footer";

    const cancelButton = document.createElement("button");
    cancelButton.className =
        "slds-button slds-button--neutral uiButton uiButton--default uiButton--neutral button--neutral";
    cancelButton.onclick = () => {
        closeMoreTabsPanel();
        openSettingsModal([]);
    };
    cancelButton.innerText = "Cancel";

    const saveButton = document.createElement("button");
    saveButton.className =
        "slds-button slds-button--neutral uiButton uiButton--default uiButton--brand button-brand editMyNavSave uiButton";
    saveButton.onclick = () => {
        closeMoreTabsPanel();
        openSettingsModal(currentlySelectedTabs);
    };
    saveButton.innerText = "Save changes";
    saveButton.disabled = true;
    saveButton.id = "add-button";

    const bodyListContainer = document.createElement("div");
    bodyListContainer.className = "slds-show itemList";

    const bodyCheckboxGroupFielSet = document.createElement("fieldset");
    bodyCheckboxGroupFielSet.className = "slds-form-element";

    const bodyCheckboxGroupFielSetDiv = document.createElement("div");
    bodyCheckboxGroupFielSetDiv.className = "slds-form-element__control";
    bodyCheckboxGroupFielSetDiv.style = "margin: 10px";
    bodyCheckboxGroupFielSetDiv.id = "checkbox-group";

    const selectedTabs = [...tabsStorage];
    const currentlySelectedTabs = Object.values(selectedTabs);

    for (const tabLabel in tabMap) {
        const checkbox = document.createElement("div");
        const isSelectedAlready = selectedTabs.includes(tabLabel) ? "true" : "";

        checkbox.innerHTML += `<div class="slds-checkbox"> <input type="checkbox" name="options" id="checkbox-${tabLabel}" value="${tabLabel}" ${
            isSelectedAlready ? 'checked=""' : ""
        } /> <label class="slds-checkbox__label" for="checkbox-${tabLabel}"> <span class="slds-checkbox_faux"></span> <span class="slds-form-element__label">${tabLabel}</span> </label> </div>`;
        checkbox.onchange = (e) => {
            const isTabLabelOnList = currentlySelectedTabs.indexOf(tabLabel);
            if (e.srcElement.checked) {
                if (isTabLabelOnList < 0) {
                    currentlySelectedTabs.push(tabLabel);
                }
            } else {
                if (isTabLabelOnList >= 0) {
                    currentlySelectedTabs.splice(isTabLabelOnList, 1);
                }
            }

            let hasChanged = false;

            if (
                Object.values(selectedTabs).length !==
                currentlySelectedTabs.length
            ) {
                hasChanged = true;
            } else {
                for (const selectedTab of selectedTabs) {
                    if (!currentlySelectedTabs.includes(selectedTab)) {
                        hasChanged = true;
                        break;
                    }
                }
            }

            if (hasChanged) {
                const addButton = document.getElementById("add-button");
                addButton.removeAttribute("disabled");
            }
        };
        bodyCheckboxGroupFielSetDiv.appendChild(checkbox);
    }

    modalFooterContainer.appendChild(cancelButton);
    modalFooterContainer.appendChild(saveButton);
    bodyCheckboxGroupFielSet.appendChild(bodyCheckboxGroupFielSetDiv);
    bodyListContainer.appendChild(bodyCheckboxGroupFielSet);
    modalBodyContainer3.appendChild(modalBodyContainer4);
    modalBodyContainer3.appendChild(bodyListContainer);
    modalBodyContainer2.appendChild(modalBodyContainer3);
    modalBodyContainer.appendChild(modalBodyContainer2);
    modalHeader.appendChild(modalCloseButton);
    modalHeader.appendChild(header);
    modalContainer.appendChild(modalHeader);
    modalContainer.appendChild(modalBodyContainer);
    modalContainer.appendChild(modalFooterContainer);
    modal.appendChild(modalContainer);
    mainModalContainer.appendChild(modalGlass);
    mainModalContainer.appendChild(modal);
    document.body.appendChild(mainModalContainer);
}


