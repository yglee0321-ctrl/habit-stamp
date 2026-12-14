export type Language = 'ko' | 'en';

// 개인정보처리방침·이용약관 공통
export const LEGAL_CONTACT_EMAIL = 'yglee0321@gmail.com';
export const LEGAL_OPERATOR = 'yungyulee';
export const LEGAL_EFFECTIVE_DATE = '2026-12-14';

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDoc {
  title: string;
  effective: string; // 예: "시행일: {date}"
  intro: string;
  sections: LegalSection[];
}

export interface TranslationDict {
  // App General & Header
  appTitle: string;
  appSubtitle: string;
  appTagline: string;
  today: string;
  yesterday: string;
  tomorrow: string;
  prevWeek: string;
  nextWeek: string;
  prevDay: string;
  nextDay: string;
  streakDays: string;
  streakDaysShort: string;
  addToHome: string;
  addToHomeShort: string;
  importPlan: string;
  importPlanShort: string;
  backup: string;
  themeToggleLight: string;
  themeToggleDark: string;
  notificationsTitle: string;
  loginGoogle: string;
  loginShort: string;
  myProfile: string;
  moreMenu: string;
  switchLanguage: string;
  languageName: string;

  // Tabs
  tabDaily: string;
  tabDailyShort: string;
  tabReport: string;
  tabReportShort: string;
  tabInsights: string;
  tabInsightsShort: string;
  tabSocial: string;
  tabSheet: string;
  tabSocialShort: string;
  tabCategories: string;
  tabCategoriesShort: string;

  // Daily Tracker
  habitAddBtn: string;
  filterAll: string;
  filterPending: string;
  filterCompleted: string;
  sortByPriority: string;
  sortByName: string;
  completionRate: string;
  allDonePraise: string;
  noHabitsTitle: string;
  noHabitsDesc: string;
  createFirstHabit: string;
  weeklyTargetGoalMet: string;
  monthlyTargetGoalMet: string;

  // Habit Card
  clickSealToStamp: string;
  clickSealToCancel: string;
  sealLabel: string;
  subStamp: string;
  subSettings: string;
  weeklySealsHeader: string;
  clickSealToRecord: string;
  editDailyNote: string;
  addDailyNote: string;
  editHabit: string;
  deleteHabit: string;
  deleteHabitConfirm: string;
  cancel: string;
  confirm: string;
  save: string;
  weeklyProgress: string;
  monthlyProgress: string;
  importanceWeight: string;

  // Importance levels
  importanceParamount: string;
  importanceHigh: string;
  importanceNormal: string;
  importanceLow: string;

  // Frequency labels
  freqEveryday: string;
  freqWeeklyTarget: string; // e.g. "주 {n}회"
  freqMonthlyTarget: string; // e.g. "월 {n}회"
  freqCustomDays: string;

  // Subcategories modal
  subModalTitle: string;
  subModalDesc: string;
  subInputPlaceholder: string;
  subAddBtn: string;
  subItemCountNotice: string;
  subSaveBtn: string;
  subClearBtn: string;

  // Note Modal
  noteModalTitle: string;
  notePlaceholder: string;
  noteSave: string;

  // Monthly Report
  reportTitle: string;
  reportSubtitle: string;
  reportGradeTitle: string;
  reportGradeDesc: string;
  reportRate: string;
  reportWeightedScore: string;
  reportTotalStamps: string;
  reportCompletedCount: string;
  reportGradeA: string;
  reportGradeB: string;
  reportGradeC: string;
  reportGradeD: string;
  reportAlbumTitle: string;

  // Weekly Insights
  insightsTitle: string;
  insightsSubtitle: string;
  insightsConsistency: string;
  insightsNeedFocus: string;
  insightsDaysOfWeek: string[];

  // Social / Fellows
  socialTitle: string;
  socialSubtitle: string;
  socialAddFriend: string;
  socialFriendCode: string;
  socialCopyCode: string;
  socialFeed: string;
  socialCheers: string;
  socialSendCheer: string;
  socialCheerSent: string;

  // Category Manager
  catManagerTitle: string;
  catManagerSubtitle: string;
  catAddBtn: string;
  catEditBtn: string;
  catDeleteBtn: string;
  catResetBtn: string;
  catNamePlaceholder: string;

  // Stamp Seals
  stampDone: string;
  stampPass: string;
  stampSuccess: string;
  stampMax: string;
  stampLucky: string;

  // Login & Legal
  loginTagline: string;
  loginButton: string;
  loginSharedComputer: string;
  loginConsent: string; // {privacy}, {terms} 자리에 링크가 들어감
  loginConsentRequired: string;
  loginInfoTitle: string;
  loginInfoItems: string[];
  privacyLink: string;
  termsLink: string;
  footerNote: string;
  legalBack: string;
  privacyPolicy: LegalDoc;
  termsOfService: LegalDoc;
}

export const translations: Record<Language, TranslationDict> = {
  ko: {
    appTitle: '습관 도장',
    appSubtitle: '한지·인장 에디션',
    appTagline: '매일의 정갈한 인장으로 새기는 삶의 변화',
    today: '오늘',
    yesterday: '어제',
    tomorrow: '내일',
    prevWeek: '« 이전 주',
    nextWeek: '다음 주 »',
    prevDay: '어제',
    nextDay: '내일',
    streakDays: '일 연속',
    streakDaysShort: '일',
    addToHome: '홈 화면 추가',
    addToHomeShort: '홈 추가',
    importPlan: '계획표로 습관 생성',
    importPlanShort: '계획표 AI',
    backup: '데이터 백업 및 복원',
    themeToggleLight: '한지 라이트 모드로 전환',
    themeToggleDark: '먹물 다크 모드로 전환',
    notificationsTitle: '알림 및 친구 응원함',
    loginGoogle: 'Google 로그인',
    loginShort: '로그인',
    myProfile: '내 프로필',
    moreMenu: '더보기 메뉴',
    switchLanguage: '언어 변경 (EN/KR)',
    languageName: '한국어',

    tabDaily: '오늘의 도장',
    tabDailyShort: '오늘',
    tabReport: '월간 리포트 (성적표)',
    tabReportShort: '월간 성적표',
    tabInsights: '주간 통계',
    tabInsightsShort: '통계',
    tabSocial: '도반 (소셜)',
    tabSheet: '기록표',
    tabSocialShort: '도반',
    tabCategories: '분류 관리',
    tabCategoriesShort: '분류',

    habitAddBtn: '새 습관 만들기',
    filterAll: '전체',
    filterPending: '미완료',
    filterCompleted: '완료',
    sortByPriority: '중요도순',
    sortByName: '이름순',
    completionRate: '목표 달성률',
    allDonePraise: '오늘의 모든 습관에 인장을 마쳤습니다! 참 훌륭합니다.',
    noHabitsTitle: '등록된 습관이 없습니다',
    noHabitsDesc: '새로운 습관을 등록하고 매일 정갈한 도장을 찍어보세요.',
    createFirstHabit: '첫 습관 추가하기',
    weeklyTargetGoalMet: '주간 달성!',
    monthlyTargetGoalMet: '월간 달성!',

    clickSealToStamp: '도장을 찍어 완료',
    clickSealToCancel: '완료됨 (클릭하여 취소)',
    sealLabel: '인장',
    subStamp: '세부',
    subSettings: '설정',
    weeklySealsHeader: '주간 도장록 (월~일)',
    clickSealToRecord: '도장 클릭시 기록',
    editDailyNote: '메모 수정',
    addDailyNote: '오늘의 메모',
    editHabit: '습관 수정',
    deleteHabit: '습관 삭제',
    deleteHabitConfirm: '이 습관을 정말 삭제하시겠습니까? 기록된 도장은 유지됩니다.',
    cancel: '취소',
    confirm: '확인',
    save: '저장',
    weeklyProgress: '이번 주 실천',
    monthlyProgress: '이번 달 실천',
    importanceWeight: '가중치',

    importanceParamount: '최상',
    importanceHigh: '높음',
    importanceNormal: '보통',
    importanceLow: '기본',

    freqEveryday: '매일',
    freqWeeklyTarget: '주 {n}회 목표',
    freqMonthlyTarget: '월 {n}회 목표',
    freqCustomDays: '특정 요일',

    subModalTitle: '세부습관 (스탬프 태그) 관리',
    subModalDesc: '예: 운동(상체/하체/유산소), 독서(인문/과학/소설) 등 도장에 새길 세부 항목을 등록하세요.',
    subInputPlaceholder: '새 세부항목 (예: 상체, 챕터1)',
    subAddBtn: '추가',
    subItemCountNotice: '세부항목을 2개 이상 등록하면 도장을 클릭할 때마다 순환하며 인장에 새겨집니다.',
    subSaveBtn: '적용 완료',
    subClearBtn: '모두 지우기',

    noteModalTitle: '오늘의 실천 메모',
    notePlaceholder: '오늘 습관을 실천하며 느낀 소회나 세부 기록을 남겨보세요...',
    noteSave: '메모 저장',

    reportTitle: '월간 습관 성적표',
    reportSubtitle: '선조들의 지혜가 담긴 4단계 인장 평가와 한 달간의 발자취',
    reportGradeTitle: '조선 성균관 4단계 평가제',
    reportGradeDesc: '과거 유생들의 배움 평가(甲·乙·丙·丁) 기준을 본떠 한 달의 정성을 4단계 인장으로 환산합니다.',
    reportRate: '전체 달성률',
    reportWeightedScore: '가중치 성취 점수',
    reportTotalStamps: '누적 도장 수',
    reportCompletedCount: '완료 횟수',
    reportGradeA: '甲 (갑) - 최우수 달성 (85% 이상)',
    reportGradeB: '乙 (을) - 우수 달성 (70% ~ 84%)',
    reportGradeC: '丙 (병) - 정진 필요 (50% ~ 69%)',
    reportGradeD: '丁 (정) - 초심 회복 (50% 미만)',
    reportAlbumTitle: '이달의 도장 앨범',

    insightsTitle: '주간 실천 분석',
    insightsSubtitle: '요일별 성실도와 습관별 달성 패턴을 파악하여 균형을 맞춥니다.',
    insightsConsistency: '가장 꾸준한 요일',
    insightsNeedFocus: '더 관심이 필요한 습관',
    insightsDaysOfWeek: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],

    socialTitle: '도반 (Fellowship)',
    socialSubtitle: '뜻을 같이하는 벗들과 일상의 인장을 나누고 응원합니다.',
    socialAddFriend: '도반 추가',
    socialFriendCode: '나의 도반 코드',
    socialCopyCode: '코드 복사',
    socialFeed: '실시간 활동 피드',
    socialCheers: '응원 죽간',
    socialSendCheer: '응원 보내기',
    socialCheerSent: '응원을 보냈습니다!',

    catManagerTitle: '습관 분류 관리',
    catManagerSubtitle: '생활의 영역별로 도장을 정갈하게 분류하세요.',
    catAddBtn: '새 분류 추가',
    catEditBtn: '분류 수정',
    catDeleteBtn: '분류 삭제',
    catResetBtn: '기본값으로 복원',
    catNamePlaceholder: '분류 이름 입력...',

    stampDone: '完',
    stampPass: '通',
    stampSuccess: '成',
    stampMax: '極',
    stampLucky: '福',

    loginTagline: '매일의 기록과 달성을 한 장의 표로',
    loginButton: 'Google 계정으로 시작하기',
    loginSharedComputer: '공용 컴퓨터예요 (창을 닫으면 자동 로그아웃)',
    loginConsent: '만 14세 이상이며 {privacy}·{terms}에 동의합니다',
    loginConsentRequired: '위 항목에 동의해야 로그인할 수 있어요.',
    loginInfoTitle: '다른 사용자는 내 기록을 볼 수 없어요',
    loginInfoItems: [
      '구글 계정의 이름·이메일은 로그인 확인에만 써요.',
      '기록은 내 계정 전용 공간에 저장되고, 다른 사용자는 볼 수 없어요.',
      '기록은 미국에 있는 구글(Firebase) 서버에 저장돼요.',
      `이 앱을 운영하는 사람(${LEGAL_OPERATOR})은 관리 화면에서 저장된 기록에 접근할 수 있어요. 문의: ${LEGAL_CONTACT_EMAIL}`,
      '기기에는 기록을 남기지 않아요. 계정 메뉴에서 언제든 탈퇴하고 모든 기록을 지울 수 있어요.',
    ],
    privacyLink: '개인정보처리방침',
    termsLink: '이용약관',
    footerNote: `습관 도장 (印) • 다른 사용자는 내 기록을 볼 수 없어요 • 문의 ${LEGAL_CONTACT_EMAIL}`,
    legalBack: '돌아가기',

    privacyPolicy: {
      title: '개인정보처리방침',
      effective: '시행일: {date}',
      intro: `습관 도장(이하 "앱")은 개인(${LEGAL_OPERATOR})이 운영하는 무료 습관 기록 서비스입니다. 앱은 기능 제공에 꼭 필요한 정보만 처리하며, 이 방침에서 그 내용을 알려드립니다.`,
      sections: [
        {
          heading: '1. 처리하는 개인정보 항목',
          body: [
            '구글 계정 정보: 이메일 주소, 이름(구글 계정의 표시 이름)',
            '습관 기록: 직접 입력한 습관 이름·설명, 날짜별 달성 여부, 메모, 분류, 앱 설정(테마·언어)',
            '로그인 시 Firebase가 만드는 계정 식별자(무작위 ID)',
          ],
        },
        {
          heading: '2. 처리 목적',
          body: ['로그인 확인과 앱 기능 제공(기록 저장·불러오기·통계 표시)에만 사용합니다. 광고, 마케팅, 분석 목적으로 사용하지 않습니다.'],
        },
        {
          heading: '3. 보관 기간과 파기',
          body: [
            '개인정보는 회원 탈퇴 시까지 보관합니다.',
            '탈퇴하면 모든 습관 기록과 로그인 계정을 즉시 삭제하며, 삭제된 정보는 복구할 수 없습니다.',
            '탈퇴하지 않고 계정 메뉴의 "내 기록 모두 삭제"로 기록만 지울 수도 있습니다.',
          ],
        },
        {
          heading: '4. 처리 위탁 및 국외 이전',
          body: [
            '앱은 로그인과 데이터 저장을 위해 Google LLC의 Firebase(Authentication, Cloud Firestore)를 이용하며, 정보는 미국에 있는 Google 서버에 저장됩니다.',
            '이전 시기·방법: 앱을 사용할 때마다 암호화된 네트워크로 전송 / 보관 기간: 위 3항과 같음',
          ],
        },
        {
          heading: '5. 제3자 제공',
          body: ['개인정보를 제3자에게 제공하거나 판매하지 않습니다. 단, 법령에 따라 요구되는 경우는 예외로 합니다.'],
        },
        {
          heading: '6. 운영자의 접근',
          body: [`운영자(${LEGAL_OPERATOR})는 Firebase 관리 화면에서 저장된 정보에 접근할 수 있습니다. 다른 사용자는 보안 규칙에 따라 내 기록을 볼 수 없습니다.`],
        },
        {
          heading: '7. 구글 시트 내보내기',
          body: [
            '내보내기를 사용하면 구글 드라이브에 "이 앱이 만든 파일만" 접근하는 권한(drive.file)을 요청합니다. 다른 드라이브 파일에는 접근하지 않습니다.',
            '내보낸 시트는 이용자 본인의 드라이브에 저장되며, 탈퇴해도 자동으로 지워지지 않습니다.',
          ],
        },
        {
          heading: '8. 기기 저장',
          body: ['로그인 상태를 유지하기 위해 브라우저 저장소를 사용합니다. 습관 기록은 기기에 저장하지 않으며, 광고·추적용 쿠키는 쓰지 않습니다.'],
        },
        {
          heading: '9. 만 14세 미만 아동',
          body: ['만 14세 미만은 앱에 가입할 수 없습니다. 만 14세 미만의 정보가 수집된 사실을 알게 되면 즉시 삭제합니다.'],
        },
        {
          heading: '10. 이용자의 권리',
          body: ['이용자는 언제든지 앱에서 자신의 정보를 열람·수정·삭제하거나 탈퇴할 수 있습니다. 그 밖의 요청은 아래 연락처로 보내 주세요.'],
        },
        {
          heading: '11. 개인정보 보호책임자 및 문의',
          body: [`책임자: ${LEGAL_OPERATOR}`, `이메일: ${LEGAL_CONTACT_EMAIL}`],
        },
        {
          heading: '12. 방침 변경',
          body: ['이 방침이 바뀌면 앱 화면에 알리고, 시행일을 갱신합니다.'],
        },
      ],
    },

    termsOfService: {
      title: '이용약관',
      effective: '시행일: {date}',
      intro: `이 약관은 습관 도장(이하 "앱")을 이용하는 조건을 정합니다. 앱을 이용하면 이 약관에 동의한 것으로 봅니다.`,
      sections: [
        {
          heading: '1. 서비스',
          body: [`앱은 개인(${LEGAL_OPERATOR})이 운영하는 무료 개인 프로젝트로, 습관을 기록하고 달성 현황을 볼 수 있는 기능을 제공합니다.`],
        },
        {
          heading: '2. 이용 자격',
          body: ['만 14세 이상이고 구글 계정이 있는 사람은 누구나 이용할 수 있습니다.'],
        },
        {
          heading: '3. 데이터와 책임의 한계',
          body: [
            '앱은 "있는 그대로" 제공되며, 운영자는 서비스가 중단 없이 또는 오류 없이 동작함을 보증하지 않습니다.',
            '관련 법령이 허용하는 범위에서, 운영자는 데이터 손실·손상이나 서비스 중단으로 생긴 손해에 대해 책임지지 않습니다.',
            '중요한 기록은 "내보내기" 기능으로 따로 보관해 두시길 권합니다.',
          ],
        },
        {
          heading: '4. 서비스 변경과 종료',
          body: ['운영자는 앱의 기능을 바꾸거나 서비스를 종료할 수 있습니다. 종료할 때는 가능한 한 미리 앱 화면에 알리겠습니다.'],
        },
        {
          heading: '5. 이용자의 의무',
          body: ['다른 사람의 계정을 쓰거나, 앱의 정상적인 운영을 방해하거나, 법령에 어긋나는 용도로 앱을 이용해서는 안 됩니다.'],
        },
        {
          heading: '6. 탈퇴',
          body: ['이용자는 계정 메뉴에서 언제든 탈퇴할 수 있으며, 탈퇴하면 기록이 즉시 삭제됩니다. 개인정보 처리는 개인정보처리방침을 따릅니다.'],
        },
        {
          heading: '7. 약관 변경과 문의',
          body: ['약관이 바뀌면 앱 화면에 알리고 시행일을 갱신합니다.', `문의: ${LEGAL_CONTACT_EMAIL}`],
        },
      ],
    },
  },
  en: {
    appTitle: 'Habit Seal',
    appSubtitle: 'Mindful Seal Edition',
    appTagline: 'Engraving lasting transformations with daily mindful seals.',
    today: 'Today',
    yesterday: 'Yesterday',
    tomorrow: 'Tomorrow',
    prevWeek: '« Prev Week',
    nextWeek: 'Next Week »',
    prevDay: 'Yesterday',
    nextDay: 'Tomorrow',
    streakDays: 'Days Streak',
    streakDaysShort: 'd',
    addToHome: 'Install App',
    addToHomeShort: 'Install',
    importPlan: 'AI Plan Import',
    importPlanShort: 'AI Plan',
    backup: 'Backup & Restore',
    themeToggleLight: 'Switch to Hanji Light Mode',
    themeToggleDark: 'Switch to Ink Dark Mode',
    notificationsTitle: 'Notifications & Cheers',
    loginGoogle: 'Sign in with Google',
    loginShort: 'Sign in',
    myProfile: 'Profile',
    moreMenu: 'More Menu',
    switchLanguage: 'Change Language (KR/EN)',
    languageName: 'English',

    tabDaily: 'Daily Seals',
    tabDailyShort: 'Daily',
    tabReport: 'Monthly Report (Grades)',
    tabReportShort: 'Report',
    tabInsights: 'Weekly Insights',
    tabInsightsShort: 'Insights',
    tabSocial: 'Fellowship (Social)',
    tabSheet: 'Log Sheet',
    tabSocialShort: 'Fellows',
    tabCategories: 'Categories',
    tabCategoriesShort: 'Categories',

    habitAddBtn: 'New Habit',
    filterAll: 'All',
    filterPending: 'Pending',
    filterCompleted: 'Done',
    sortByPriority: 'By Priority',
    sortByName: 'By Name',
    completionRate: 'Completion Rate',
    allDonePraise: 'All habit seals stamped for today! Outstanding discipline.',
    noHabitsTitle: 'No habits registered yet',
    noHabitsDesc: 'Create your first habit and stamp your mark of progress every day.',
    createFirstHabit: 'Add First Habit',
    weeklyTargetGoalMet: 'Weekly Goal Met!',
    monthlyTargetGoalMet: 'Monthly Goal Met!',

    clickSealToStamp: 'Click seal to stamp done',
    clickSealToCancel: 'Completed (Click to undo)',
    sealLabel: 'Seal',
    subStamp: 'Sub',
    subSettings: 'Settings',
    weeklySealsHeader: 'Weekly Stamp Journal (Mon~Sun)',
    clickSealToRecord: 'Click seal to log',
    editDailyNote: 'Edit Note',
    addDailyNote: 'Daily Note',
    editHabit: 'Edit Habit',
    deleteHabit: 'Delete Habit',
    deleteHabitConfirm: 'Are you sure you want to delete this habit? Existing logs will be preserved.',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    weeklyProgress: 'This Week',
    monthlyProgress: 'This Month',
    importanceWeight: 'Weight',

    importanceParamount: 'Paramount',
    importanceHigh: 'High',
    importanceNormal: 'Normal',
    importanceLow: 'Basic',

    freqEveryday: 'Daily',
    freqWeeklyTarget: '{n}x / week goal',
    freqMonthlyTarget: '{n}x / month goal',
    freqCustomDays: 'Custom Days',

    subModalTitle: 'Sub-habits (Stamp Tags) Settings',
    subModalDesc: 'e.g. Workout (Chest/Back/Cardio), Reading (Science/Fiction/History) to engrave into the seal.',
    subInputPlaceholder: 'New sub-tag (e.g. Upper Body, Chapter 1)',
    subAddBtn: 'Add',
    subItemCountNotice: 'When 2+ sub-items are added, clicking the seal cycles through each sub-tag onto the seal.',
    subSaveBtn: 'Save Settings',
    subClearBtn: 'Clear All',

    noteModalTitle: 'Daily Practice Reflection',
    notePlaceholder: 'Write your reflections, achievements, or details for today...',
    noteSave: 'Save Note',

    reportTitle: 'Monthly Habit Grade Report',
    reportSubtitle: 'Traditional 4-tier seal evaluation reflecting scholarly mindfulness and monthly progress',
    reportGradeTitle: 'Traditional 4-Tier Evaluation',
    reportGradeDesc: 'Modeled after historic scholarly academic assessments (甲·乙·丙·丁), grading your monthly perseverance into authentic seals.',
    reportRate: 'Overall Completion',
    reportWeightedScore: 'Weighted Achievement Score',
    reportTotalStamps: 'Total Seals Collected',
    reportCompletedCount: 'Completions',
    reportGradeA: '甲 (Grade A) - Exceptional Mastery (85%+)',
    reportGradeB: '乙 (Grade B) - Commendable Progress (70% ~ 84%)',
    reportGradeC: '丙 (Grade C) - Continued Dedication (50% ~ 69%)',
    reportGradeD: '丁 (Grade D) - Renewed Beginner Mind (Below 50%)',
    reportAlbumTitle: 'Monthly Seal Stamp Album',

    insightsTitle: 'Weekly Practice Insights',
    insightsSubtitle: 'Analyze daily consistency and habit patterns to cultivate harmonious balance.',
    insightsConsistency: 'Most Consistent Day',
    insightsNeedFocus: 'Habits Needing Attention',
    insightsDaysOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],

    socialTitle: 'Fellowship (Social)',
    socialSubtitle: 'Share daily seals and walk the path of discipline alongside fellow practitioners.',
    socialAddFriend: 'Add Fellow',
    socialFriendCode: 'My Fellow Code',
    socialCopyCode: 'Copy Code',
    socialFeed: 'Live Activity Feed',
    socialCheers: 'Cheer Scrolls',
    socialSendCheer: 'Send Cheer',
    socialCheerSent: 'Cheer dispatched!',

    catManagerTitle: 'Manage Habit Categories',
    catManagerSubtitle: 'Organize your habit seals into elegant life domains.',
    catAddBtn: 'Add New Category',
    catEditBtn: 'Edit Category',
    catDeleteBtn: 'Delete Category',
    catResetBtn: 'Restore Defaults',
    catNamePlaceholder: 'Enter category name...',

    stampDone: 'DONE',
    stampPass: 'PASS',
    stampSuccess: 'OK',
    stampMax: 'MAX',
    stampLucky: 'BLESS',

    loginTagline: 'Your daily records and goals, on one sheet',
    loginButton: 'Continue with Google',
    loginSharedComputer: 'This is a shared computer (sign out when the window closes)',
    loginConsent: 'I am 14 or older and agree to the {privacy} and {terms}',
    loginConsentRequired: 'Please agree to the above to sign in.',
    loginInfoTitle: 'Other users cannot see your records',
    loginInfoItems: [
      'Your Google name and email are used only to sign you in.',
      'Your records are stored in a space only your account can access; other users cannot see them.',
      'Records are stored on Google (Firebase) servers in the United States.',
      `The person who runs this app (${LEGAL_OPERATOR}) can access stored records through the admin console. Contact: ${LEGAL_CONTACT_EMAIL}`,
      'Nothing is kept on your device. You can delete your account and all records at any time from the account menu.',
    ],
    privacyLink: 'Privacy Policy',
    termsLink: 'Terms of Service',
    footerNote: `Habit Seal (印) • Other users cannot see your records • Contact ${LEGAL_CONTACT_EMAIL}`,
    legalBack: 'Back',

    privacyPolicy: {
      title: 'Privacy Policy',
      effective: 'Effective: {date}',
      intro: `Habit Seal ("the app") is a free habit tracker run by an individual (${LEGAL_OPERATOR}). The app processes only the information it needs to work, as described below.`,
      sections: [
        {
          heading: '1. Information we process',
          body: [
            'Google account information: email address and name (your Google display name)',
            'Habit records: habit names and descriptions you enter, daily completion, notes, categories, and app settings (theme, language)',
            'An account identifier (a random ID) created by Firebase when you sign in',
          ],
        },
        {
          heading: '2. Purpose',
          body: ['Used only to sign you in and provide the app (saving and loading records, showing statistics). Never used for advertising, marketing, or analytics.'],
        },
        {
          heading: '3. Retention and deletion',
          body: [
            'Your information is kept until you delete your account.',
            'When you delete your account, all habit records and your sign-in account are deleted immediately and cannot be recovered.',
            'You can also delete only your records with "Delete all my records" in the account menu.',
          ],
        },
        {
          heading: '4. Service providers and international transfer',
          body: [
            'The app uses Firebase (Authentication, Cloud Firestore) by Google LLC for sign-in and storage. Data is stored on Google servers in the United States.',
            'When and how: sent over an encrypted connection whenever you use the app / Retention: as in section 3',
          ],
        },
        {
          heading: '5. Sharing with third parties',
          body: ['We do not share or sell your information to third parties, except where required by law.'],
        },
        {
          heading: '6. Operator access',
          body: [`The operator (${LEGAL_OPERATOR}) can access stored information through the Firebase admin console. Other users cannot see your records, as enforced by security rules.`],
        },
        {
          heading: '7. Exporting to Google Sheets',
          body: [
            'If you use export, the app asks for permission to access only files it creates in your Google Drive (drive.file). It cannot access your other Drive files.',
            'Exported sheets are saved in your own Drive and are not deleted automatically when you delete your account.',
          ],
        },
        {
          heading: '8. On-device storage',
          body: ['Browser storage is used to keep you signed in. Habit records are not stored on your device, and no advertising or tracking cookies are used.'],
        },
        {
          heading: '9. Children under 14',
          body: ['Children under 14 may not sign up. If we learn that information from a child under 14 has been collected, we will delete it immediately.'],
        },
        {
          heading: '10. Your rights',
          body: ['You can view, edit, or delete your information, or delete your account, at any time in the app. For any other request, contact us below.'],
        },
        {
          heading: '11. Privacy officer and contact',
          body: [`Officer: ${LEGAL_OPERATOR}`, `Email: ${LEGAL_CONTACT_EMAIL}`],
        },
        {
          heading: '12. Changes',
          body: ['If this policy changes, we will announce it in the app and update the effective date.'],
        },
      ],
    },

    termsOfService: {
      title: 'Terms of Service',
      effective: 'Effective: {date}',
      intro: 'These terms set out the conditions for using Habit Seal ("the app"). By using the app, you agree to these terms.',
      sections: [
        {
          heading: '1. The service',
          body: [`The app is a free personal project run by an individual (${LEGAL_OPERATOR}) that lets you record habits and see your progress.`],
        },
        {
          heading: '2. Eligibility',
          body: ['Anyone aged 14 or older with a Google account may use the app.'],
        },
        {
          heading: '3. Your data and limitation of liability',
          body: [
            'The app is provided "as is". The operator does not guarantee that it will work without interruption or errors.',
            'To the extent permitted by law, the operator is not liable for any loss or corruption of data or for damages caused by service interruptions.',
            'We recommend keeping a copy of important records using the "Export" feature.',
          ],
        },
        {
          heading: '4. Changes and termination',
          body: ['The operator may change features or shut down the service. Where possible, a shutdown will be announced in the app in advance.'],
        },
        {
          heading: '5. Your responsibilities',
          body: ["Do not use someone else's account, interfere with the app's normal operation, or use the app for unlawful purposes."],
        },
        {
          heading: '6. Deleting your account',
          body: ['You can delete your account at any time from the account menu; your records are deleted immediately. Personal information is handled according to the Privacy Policy.'],
        },
        {
          heading: '7. Changes to these terms and contact',
          body: ['If these terms change, we will announce it in the app and update the effective date.', `Contact: ${LEGAL_CONTACT_EMAIL}`],
        },
      ],
    },
  },
};
