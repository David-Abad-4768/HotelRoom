import { createRequire } from 'module';const require = createRequire(import.meta.url);
import {
  animate,
  style,
  transition,
  trigger
} from "./chunk-J26BTVBL.js";
import {
  AsyncPipe,
  CommonModule,
  NgForOf,
  NgIf,
  NgStyle
} from "./chunk-2F3TTHPK.js";
import {
  Component,
  Inject,
  Injectable,
  InjectionToken,
  Input,
  NgModule,
  setClassMetadata,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject,
  ɵɵnamespaceSVG,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UF6QUWET.js";
import {
  require_cjs
} from "./chunk-YLOSDPNU.js";
import "./chunk-N47CTDYL.js";
import "./chunk-GDDANING.js";
import {
  __toESM
} from "./chunk-YHCV7DAQ.js";

// node_modules/.pnpm/ngx-toast-notifier@0.0.7_@angular+common@19.1.3_@angular+core@19.1.3_rxjs@7.8.1_zone.js@0.15._vlpcbyqbt4i2plk56xk35w5hza/node_modules/ngx-toast-notifier/fesm2015/ngx-toast-notifier.mjs
var import_rxjs = __toESM(require_cjs(), 1);
var _c0 = (a0) => ({
  "background-color": a0
});
function NotificationComponent__svg_svg_2_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "svg", 4);
    ɵɵelement(1, "path", 5);
    ɵɵelementEnd();
  }
}
function NotificationComponent__svg_svg_3_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "svg", 4);
    ɵɵelement(1, "path", 6);
    ɵɵelementEnd();
  }
}
function NotificationComponent__svg_svg_4_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "svg", 4);
    ɵɵelement(1, "path", 7);
    ɵɵelementEnd();
  }
}
function NotificationComponent__svg_svg_5_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵnamespaceSVG();
    ɵɵelementStart(0, "svg", 4);
    ɵɵelement(1, "path", 8);
    ɵɵelementEnd();
  }
}
function NgxToastNotifierComponent_ngx_notification_1_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelement(0, "ngx-notification", 2);
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    ɵɵproperty("notificationData", item_r1)("@onEnterLeave", void 0);
  }
}
var DefaultGlobalConfig = {
  timeOut: 3e3,
  bgColors: {
    success: "#54a254",
    warning: "#e09f26",
    info: "#1976d2",
    danger: "#da2d2d"
  }
};
var NOTIFICATION_CONFIG = new InjectionToken("NotificationConfig");
var NgxToastNotifierService = class {
  constructor(config) {
    this.$notifications = new import_rxjs.BehaviorSubject([]);
    this.$notificationsObs = this.$notifications.asObservable();
    this.defaultConfig = config;
  }
  get notifications() {
    return this.$notifications.value;
  }
  onShowNotification(notification) {
    this.$notifications.next([...this.notifications, Object.assign({}, notification)]);
    setTimeout(() => {
      this.onRemove();
    }, this.defaultConfig.config.timeOut ? this.defaultConfig.config.timeOut : this.defaultConfig.default.timeOut);
  }
  onRemove() {
    this.notifications.shift();
    this.$notifications.next(this.notifications);
  }
};
NgxToastNotifierService.ɵfac = function NgxToastNotifierService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || NgxToastNotifierService)(ɵɵinject(NOTIFICATION_CONFIG));
};
NgxToastNotifierService.ɵprov = ɵɵdefineInjectable({
  token: NgxToastNotifierService,
  factory: NgxToastNotifierService.ɵfac,
  providedIn: "root"
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxToastNotifierService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], function() {
    return [{
      type: void 0,
      decorators: [{
        type: Inject,
        args: [NOTIFICATION_CONFIG]
      }]
    }];
  }, null);
})();
var NgxToastService = class {
  constructor(ngxToastService) {
    this.ngxToastService = ngxToastService;
  }
  onSuccess(title, text) {
    var _a;
    const notification = {
      text,
      title,
      icon: "success",
      bgColor: ((_a = this.ngxToastService.defaultConfig.config.bgColors) === null || _a === void 0 ? void 0 : _a.success) ? this.ngxToastService.defaultConfig.config.bgColors.success : this.ngxToastService.defaultConfig.default.bgColors.success
    };
    this.ngxToastService.onShowNotification(notification);
  }
  onInfo(title, text) {
    var _a;
    const notification = {
      text,
      title,
      icon: "info",
      bgColor: ((_a = this.ngxToastService.defaultConfig.config.bgColors) === null || _a === void 0 ? void 0 : _a.info) ? this.ngxToastService.defaultConfig.config.bgColors.info : this.ngxToastService.defaultConfig.default.bgColors.info
    };
    this.ngxToastService.onShowNotification(notification);
  }
  onWarning(title, text) {
    var _a;
    const notification = {
      text,
      title,
      icon: "warning",
      bgColor: ((_a = this.ngxToastService.defaultConfig.config.bgColors) === null || _a === void 0 ? void 0 : _a.warning) ? this.ngxToastService.defaultConfig.config.bgColors.warning : this.ngxToastService.defaultConfig.default.bgColors.warning
    };
    this.ngxToastService.onShowNotification(notification);
  }
  onDanger(title, text) {
    var _a;
    const notification = {
      text,
      title,
      icon: "danger",
      bgColor: ((_a = this.ngxToastService.defaultConfig.config.bgColors) === null || _a === void 0 ? void 0 : _a.danger) ? this.ngxToastService.defaultConfig.config.bgColors.danger : this.ngxToastService.defaultConfig.default.bgColors.danger
    };
    this.ngxToastService.onShowNotification(notification);
  }
};
NgxToastService.ɵfac = function NgxToastService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || NgxToastService)(ɵɵinject(NgxToastNotifierService));
};
NgxToastService.ɵprov = ɵɵdefineInjectable({
  token: NgxToastService,
  factory: NgxToastService.ɵfac,
  providedIn: "root"
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxToastService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], function() {
    return [{
      type: NgxToastNotifierService
    }];
  }, null);
})();
var onEnterLeave = trigger("onEnterLeave", [transition(":enter", [style({
  opacity: "0"
}), animate(500, style({
  opacity: "1"
}))]), transition(":leave", [style({
  opacity: "1"
}), animate(500, style({
  opacity: "0"
}))])]);
var NotificationComponent = class {
  constructor(notificationSvc) {
    this.notificationSvc = notificationSvc;
  }
};
NotificationComponent.ɵfac = function NotificationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || NotificationComponent)(ɵɵdirectiveInject(NgxToastNotifierService));
};
NotificationComponent.ɵcmp = ɵɵdefineComponent({
  type: NotificationComponent,
  selectors: [["ngx-notification"]],
  inputs: {
    notificationData: "notificationData"
  },
  standalone: false,
  decls: 11,
  vars: 9,
  consts: [[1, "wrap-notification", 3, "ngStyle"], [1, "icon-start"], ["viewBox", "0 0 24 24", 4, "ngIf"], [1, "wrap-texts"], ["viewBox", "0 0 24 24"], ["fill", "currentColor", "d", "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z"], ["fill", "currentColor", "d", "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"], ["fill", "currentColor", "d", "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"], ["fill", "currentColor", "d", "M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M14.59,8L12,10.59L9.41,8L8,9.41L10.59,12L8,14.59L9.41,16L12,13.41L14.59,16L16,14.59L13.41,12L16,9.41L14.59,8Z"]],
  template: function NotificationComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0)(1, "div", 1);
      ɵɵtemplate(2, NotificationComponent__svg_svg_2_Template, 2, 0, "svg", 2)(3, NotificationComponent__svg_svg_3_Template, 2, 0, "svg", 2)(4, NotificationComponent__svg_svg_4_Template, 2, 0, "svg", 2)(5, NotificationComponent__svg_svg_5_Template, 2, 0, "svg", 2);
      ɵɵelementEnd();
      ɵɵelementStart(6, "div", 3)(7, "h3");
      ɵɵtext(8);
      ɵɵelementEnd();
      ɵɵelementStart(9, "p");
      ɵɵtext(10);
      ɵɵelementEnd()()();
    }
    if (rf & 2) {
      ɵɵproperty("ngStyle", ɵɵpureFunction1(7, _c0, ctx.notificationData.bgColor));
      ɵɵadvance(2);
      ɵɵproperty("ngIf", ctx.notificationData.icon === "success");
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.notificationData.icon === "info");
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.notificationData.icon === "warning");
      ɵɵadvance();
      ɵɵproperty("ngIf", ctx.notificationData.icon === "danger");
      ɵɵadvance(3);
      ɵɵtextInterpolate(ctx.notificationData.title);
      ɵɵadvance(2);
      ɵɵtextInterpolate(ctx.notificationData.text);
    }
  },
  dependencies: [NgStyle, NgIf],
  styles: ["[_nghost-%COMP%]{cursor:default}.wrap-notification[_ngcontent-%COMP%]{display:flex;padding:10px 15px;width:100%;border-radius:5px;margin-bottom:8px;color:#fff;min-height:50px}.icon-start[_ngcontent-%COMP%]{height:30px;width:30px;flex:0 0 30px;margin-right:5px}.wrap-texts[_ngcontent-%COMP%]{flex:auto}.wrap-texts[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:16px;width:100%;margin:0}.wrap-texts[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px;width:100%;margin:0}.wrap-notification[_ngcontent-%COMP%]:hover{box-shadow:0 10px 70px -3px #0000001a}"]
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationComponent, [{
    type: Component,
    args: [{
      selector: "ngx-notification",
      template: `
    <div
      class="wrap-notification"
      [ngStyle]="{'background-color' : notificationData.bgColor}"
    >
      <div class="icon-start">
        <svg viewBox="0 0 24 24" *ngIf="notificationData.icon === 'success'">
          <path
            fill="currentColor"
            d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z"
          />
        </svg>
        <svg viewBox="0 0 24 24" *ngIf="notificationData.icon === 'info'">
          <path
            fill="currentColor"
            d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"
          />
        </svg>
        <svg viewBox="0 0 24 24" *ngIf="notificationData.icon === 'warning'">
          <path
            fill="currentColor"
            d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"
          />
        </svg>

        <svg viewBox="0 0 24 24" *ngIf="notificationData.icon === 'danger'">
          <path
            fill="currentColor"
            d="M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M14.59,8L12,10.59L9.41,8L8,9.41L10.59,12L8,14.59L9.41,16L12,13.41L14.59,16L16,14.59L13.41,12L16,9.41L14.59,8Z"
          />
        </svg>
      </div>
      <div class="wrap-texts">
        <h3>{{ notificationData.title }}</h3>
        <p>{{ notificationData.text }}</p>
      </div>
    </div>
  `,
      styles: [`
      :host{
        cursor: default;
      }
      .wrap-notification {
        display: flex;
        padding: 10px 15px;
        width: 100%;
        border-radius: 5px;
        margin-bottom: 8px;
        color: #ffffff;
        min-height: 50px;
      }

      .icon-start {
        height: 30px;
        width: 30px;
        flex: 0 0 30px;
        margin-right: 5px;
      }
      
      .wrap-texts {
        flex: auto;
      }

      .wrap-texts h3 {
        font-size: 16px;
        width: 100%;
        margin: 0;
      }

      .wrap-texts p {
        font-size: 14px;
        width: 100%;
        margin: 0;
      }

      .wrap-notification:hover {
        box-shadow: 0px 10px 70px -3px rgba(0, 0, 0, 0.1);
      }
    `]
    }]
  }], function() {
    return [{
      type: NgxToastNotifierService
    }];
  }, {
    notificationData: [{
      type: Input
    }]
  });
})();
var NgxToastNotifierComponent = class {
  constructor(notificationSvc) {
    this.notificationSvc = notificationSvc;
  }
  ngOnInit() {
    this.$notifications = this.notificationSvc.$notificationsObs;
  }
};
NgxToastNotifierComponent.ɵfac = function NgxToastNotifierComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || NgxToastNotifierComponent)(ɵɵdirectiveInject(NgxToastNotifierService));
};
NgxToastNotifierComponent.ɵcmp = ɵɵdefineComponent({
  type: NgxToastNotifierComponent,
  selectors: [["ngx-toast-notifier"]],
  standalone: false,
  decls: 3,
  vars: 3,
  consts: [[1, "wrap-notifications"], [3, "notificationData", 4, "ngFor", "ngForOf"], [3, "notificationData"]],
  template: function NgxToastNotifierComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵelementStart(0, "div", 0);
      ɵɵtemplate(1, NgxToastNotifierComponent_ngx_notification_1_Template, 1, 2, "ngx-notification", 1);
      ɵɵpipe(2, "async");
      ɵɵelementEnd();
    }
    if (rf & 2) {
      ɵɵadvance();
      ɵɵproperty("ngForOf", ɵɵpipeBind1(2, 1, ctx.$notifications));
    }
  },
  dependencies: [NotificationComponent, NgForOf, AsyncPipe],
  styles: ["[_nghost-%COMP%]{display:flex;position:fixed;width:300px;height:auto;max-height:100vh;overflow:auto;top:80px;right:15px;z-index:99}.wrap-notifications[_ngcontent-%COMP%]{position:relative;width:100%;overflow:hidden}@media only screen and (max-width: 500px){[_nghost-%COMP%]{width:95%;top:20px;left:0;right:0;bottom:0;margin:auto}}"],
  data: {
    animation: [onEnterLeave]
  }
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxToastNotifierComponent, [{
    type: Component,
    args: [{
      selector: "ngx-toast-notifier",
      template: `
    <div class="wrap-notifications">
      <ngx-notification
        [notificationData]="item"
        *ngFor="let item of $notifications | async"
        @onEnterLeave
      >
      </ngx-notification>
    </div>
  `,
      styles: [`
      :host {
        display: flex;
        position: fixed;
        width: 300px;
        height: auto;
        max-height: 100vh;
        overflow: auto;
        top: 80px;
        right: 15px;
        z-index: 99;
      }

      .wrap-notifications {
        position: relative;
        width: 100%;
        overflow: hidden;
      }

      @media only screen and (max-width: 500px) {
        :host {
          width: 95%;
          top: 20px;
          left: 0;
          right: 0;
          bottom: 0;
          margin: auto;
        }
      }
    `],
      animations: [onEnterLeave]
    }]
  }], function() {
    return [{
      type: NgxToastNotifierService
    }];
  }, null);
})();
var NgxToastNotifierModule = class _NgxToastNotifierModule {
  static forRoot(config = {}) {
    return {
      ngModule: _NgxToastNotifierModule,
      providers: [{
        provide: NOTIFICATION_CONFIG,
        useValue: {
          default: DefaultGlobalConfig,
          config
        }
      }]
    };
  }
};
NgxToastNotifierModule.ɵfac = function NgxToastNotifierModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || NgxToastNotifierModule)();
};
NgxToastNotifierModule.ɵmod = ɵɵdefineNgModule({
  type: NgxToastNotifierModule,
  declarations: [NgxToastNotifierComponent, NotificationComponent],
  imports: [CommonModule],
  exports: [NgxToastNotifierComponent]
});
NgxToastNotifierModule.ɵinj = ɵɵdefineInjector({
  imports: [[CommonModule]]
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxToastNotifierModule, [{
    type: NgModule,
    args: [{
      declarations: [NgxToastNotifierComponent, NotificationComponent],
      imports: [CommonModule],
      exports: [NgxToastNotifierComponent]
    }]
  }], null, null);
})();
export {
  DefaultGlobalConfig,
  NOTIFICATION_CONFIG,
  NgxToastNotifierComponent,
  NgxToastNotifierModule,
  NgxToastNotifierService,
  NgxToastService,
  NotificationComponent,
  onEnterLeave
};
//# sourceMappingURL=ngx-toast-notifier.js.map
