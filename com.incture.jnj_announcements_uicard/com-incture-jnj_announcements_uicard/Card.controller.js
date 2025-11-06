sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/HTML"
], function (MessageToast, Controller, JSONModel, HTML) {
    "use strict";

    return Controller.extend("com.incture.jnj_announcements_uicard.Card", {
        onInit: function () {
        },
        
        onAfterRendering: function () {
            var sUrl = "https://incbtpcoe-cpwz-poc-com-incture-standaloneui-router.cfapps.us10-001.hana.ondemand.com";
            var sIframeHtml = "<iframe src='" + sUrl + "' width='100%' height='400' frameborder='0'></iframe>";

            // To get the global model defined in manifest.json
            var oModel = this.getOwnerComponent().getModel("iframeModel");

            // Set property in the global model
            oModel.setProperty("/iframeContent", sIframeHtml);
        },

        onInfoPress: function (oEvent) {

        }
    });
});
