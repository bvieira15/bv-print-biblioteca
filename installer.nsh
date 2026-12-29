!macro preInit
    SetRegView 64
    WriteRegExpandStr HKLM "${INSTALL_REGISTRY_KEY}" InstallLocation "$PROGRAMFILES64\BV Print Biblioteca"
    WriteRegExpandStr HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation "$PROGRAMFILES64\BV Print Biblioteca"
    SetRegView 32
    WriteRegExpandStr HKLM "${INSTALL_REGISTRY_KEY}" InstallLocation "$PROGRAMFILES\BV Print Biblioteca"
    WriteRegExpandStr HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation "$PROGRAMFILES\BV Print Biblioteca"
!macroend

!macro customInstall
    SetOutPath "$INSTDIR"
    CreateDirectory "$LOCALAPPDATA\BV Print Biblioteca"
    CreateDirectory "$LOCALAPPDATA\BV Print Biblioteca\data"
    
    # Preserve existing database during updates
    ${If} ${FileExists} "$LOCALAPPDATA\BV Print Biblioteca\data\printventory.db"
        CreateDirectory "$LOCALAPPDATA\BV Print Biblioteca\data\backup"
        CopyFiles "$LOCALAPPDATA\BV Print Biblioteca\data\printventory.db" "$LOCALAPPDATA\BV Print Biblioteca\data\backup\printventory.db"
    ${EndIf}
    
    SetShellVarContext current
    # CreateShortCut "$DESKTOP\BV Print Biblioteca.lnk" "$INSTDIR\BV Print Biblioteca.exe"
    CreateDirectory "$SMPROGRAMS\BV Print Biblioteca"
    CreateShortCut "$SMPROGRAMS\BV Print Biblioteca\BV Print Biblioteca.lnk" "$INSTDIR\BV Print Biblioteca.exe"
!macroend

!macro customUnInstall
    SetShellVarContext current
    Delete "$DESKTOP\BV Print Biblioteca.lnk"
    RMDir /r "$SMPROGRAMS\BV Print Biblioteca"
    
    # Don't remove user data on uninstall
    # RMDir /r "$LOCALAPPDATA\BV Print Biblioteca"
    ExecWait 'schtasks /Delete /TN "BV Print Biblioteca\Database Backup" /F'
    
    # Instead, only remove the application files
    RMDir /r "$INSTDIR"
!macroend 